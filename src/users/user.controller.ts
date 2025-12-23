import { Controller, Get, Param, Post, Body, HttpCode, Headers, UseGuards, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';
import { AuthGuard } from './guards/auh.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import type { PayloadType } from '../utils/types';
import { User } from './user.entity';
import { Roles } from './decorators/user-role.decorator';
import { UserType } from '../utils/enums';
import { AuthRolesGuard } from './guards/auth-roles.guard';



@Controller('/api/users')
export class UserController {

    constructor(private readonly userService: UserService) { }


    @Roles(UserType.ADMIN, UserType.USER)
    @UseGuards(AuthRolesGuard)
    @Get()
    public getAllUsers(): Promise<User[]> {
        return this.userService.findAll();
    }
   
    @Get('/:id')
    public getUserById(@Param('id') id: number) {
        return this.userService.findById(id);
    }

    @Get('/:email')
    public getUserByEmail(@Param("email") email: string) {
        return this.userService.findByEmail(email);
    }


    @Post('auth/register')
    public signUp(@Body() body: RegisterDto) {
        return this.userService.register(body);
    }


    @Post('auth/login')
    @HttpCode(200)
    public signIn(@Body() body: LoginDto) {
        return this.userService.login(body);
    }


    @UseGuards(AuthGuard)
    @Get('/auth/current-user')
    public currentUser(@CurrentUser() user: PayloadType): Promise<User> {
        return this.userService.getCurrentUser(user.id);
    }

}