import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { LoginUserDto } from 'src/user/dto/login-user-dto';
import { Role } from 'src/role/entities/role.entity';


@Injectable()
export class AuthService {

    constructor(
        private readonly jwtService: JwtService,
        private readonly userService:UserService
    ){}

    async login(loginUserDto: LoginUserDto){
        const user = await this.userService.validateUser(loginUserDto);
        return {accessToken: this.jwtService.sign({roles: user.roles.map(role => role.type), userId: user.id})};
    }
}
