import { IsEmail, IsNotEmpty, IsString, Length, MaxLength, MinLength, } from "class-validator";


export class RegisterDto{
    @IsEmail()
    @MaxLength(250)
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    @MinLength(6)
    @IsString()
    password: string;

    
    @Length(0, 150)
    username?: string
}