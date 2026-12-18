import {IsString, IsEmail, IsPhoneNumber, IsOptional} from 'class-validator';
export class UpdateUserDto{
    @IsOptional()
    @IsString()
    userName?: string;
    
    @IsOptional()
    @IsString()
    @IsPhoneNumber()
    phone?: string;

    @IsOptional()
    @IsString()
    firstname?: string;

    @IsOptional()
    @IsString()
    lastName?: string;

    @IsOptional()
    @IsEmail()
    email?: string;
}
