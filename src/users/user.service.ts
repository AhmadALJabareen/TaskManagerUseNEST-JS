import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { RegisterDto } from './dtos/register.dto';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dtos/login.dto';
import { log } from 'console';
import { JwtService } from '@nestjs/jwt';
import { PayloadType } from '../utils/types';
@Injectable()
export class UserService {
    constructor(@InjectRepository(User) 
    private readonly userRepository:Repository<User>,
    private readonly jwtservice:JwtService
){}

    public findAll():Promise<User[]>{
        return this.userRepository.find();
    }

    public async findById(id:number){
        const user = await this.userRepository.findOne({where:{id}});
        if(!user) throw new NotFoundException("User not found");
        return user;
    }

    public findByEmail(email:string){
        return this.userRepository.findOneBy({email});
    }

    public async register(registerDto:RegisterDto){
        const {email,password,username} = registerDto;

        const user = await this.findByEmail(email);
        if(user) throw new BadRequestException("User already exist");

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        let newUser = this.userRepository.create({email,password:hashedPassword,username});
        newUser =await this.userRepository.save(newUser);

        const payload:PayloadType = {id:newUser.id,role:newUser.role};
        const accessToken = await this.jwtservice.signAsync(payload);

        return {accessToken};
        
    }


    public async login(loginDto:LoginDto){
        const{email,password}=loginDto;

        const user = await this.findByEmail(email);
        if(!user) throw new BadRequestException("User not found");

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) throw new BadRequestException("Invalid credentials");
        
        const payload:PayloadType = {id:user.id,role:user.role};
        const accessToken = await this.jwtservice.signAsync(payload);

        return {accessToken};
    }

    public async getCurrentUser(id:number){
        return this.findById(id);
    
    }


}