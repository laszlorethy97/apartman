import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CreateUserDto } from '../DTO/userDto/create-user-dto';
import { LoginUserDto } from '../DTO/userDto/login-user-dto';
import { LoginResponseDto } from '../DTO/userDto/login-response-dto';
import { UserResponseDto } from '../DTO/userDto/user-response-dto';
import { Observable } from 'rxjs';
import { EditUserDto } from '../DTO/userDto/edit-user-dto';


@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(
    private readonly httpClient: HttpClient,
  ){}

  public create(createUserDto: CreateUserDto): Observable<UserResponseDto>{
    return this.httpClient.post<UserResponseDto>('/api/user/create', createUserDto);
  }

  public login(loginUserDto: LoginUserDto): Observable<LoginResponseDto>{
    return this.httpClient.post<LoginResponseDto>('/api/auth/login', loginUserDto);
  }

  public edit(dto: EditUserDto){
    return this.httpClient.patch('/api/user/update', dto);
  }

  public getUser(): Observable<EditUserDto>{
    return this.httpClient.get<EditUserDto>('/api/user/show/data');
  }
}
