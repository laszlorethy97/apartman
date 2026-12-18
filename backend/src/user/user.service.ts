import { ConflictException, Injectable, NotFoundException, UnauthorizedException} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Brackets, Repository } from 'typeorm';
import { Role } from 'src/role/entities/role.entity';
import { InternalServerErrorException } from '@nestjs/common';
import { LoginUserDto } from './dto/login-user-dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>
  ){}

  public async accountExists(createUserDto: CreateUserDto): Promise<boolean> {
    return await this.userRepository
    .createQueryBuilder('user')
    .where('user.userName = :userName', {userName: createUserDto.userName})
    .orWhere('user.email = :email', {email: createUserDto.email})
    .getExists();
  }

  public async createPasswordHash(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  public async create(createUserDto: CreateUserDto): Promise<User>{
    const role = await this.roleRepository.findOneBy({id: 1});
    if(!role) throw new InternalServerErrorException();
    if(await this.accountExists(createUserDto)) throw new ConflictException();
    createUserDto.password = await this.createPasswordHash(createUserDto.password);
    const user = this.userRepository.create(createUserDto);
    user.roles = [role];
    return await this.userRepository.save(user);
  }

  public async validateUser(loginUserDto: LoginUserDto): Promise<User>{
    const user = await this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'role')
      .where('user.userName = :userName', {userName: loginUserDto.userName})
      .getOne();
      if(user === null) throw new UnauthorizedException();
      if(!(await bcrypt.compare(loginUserDto.password, user.password))) throw new UnauthorizedException();
      return user;
  }

  public async IsExist(id: number, updateUserDto: UpdateUserDto): Promise<boolean> {
    return await this.userRepository
    .createQueryBuilder('user')
    .where( new Brackets((qb) => {
      qb.where('user.userName = :userName', {userName: updateUserDto.userName})
      .orWhere('user.email = :email', {email: updateUserDto.email})
    }))
    .andWhere('user.id != :id', {id: id})
    .getExists();
  }

  public async update(id: number, updateUserDto: UpdateUserDto){
    const existingUser = await this.userRepository.findOneBy({ id });
    if (!existingUser) throw new NotFoundException();
    if(await this.IsExist(id, updateUserDto)) throw new ConflictException('this Email or name alredy exist');
    await this.userRepository.update(id, updateUserDto);
    return this.userRepository.findOneByOrFail({id});
  }

  public async getUserById(id: number): Promise<UpdateUserDto>{
    const user = await this.userRepository.findOneBy({ id });
    if(!user) throw new NotFoundException('user not found');
    return {
      userName: user.userName,
      phone: user.phone,
      firstname: user.firstname,
      lastName: user.lastName,
      email: user.email
    }
  }
}
