import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from  'src/users/entities/user.entity';
import { CreateUserDto, UpdateUserDto } from 'src/users/dtos/user.dtos';


@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private userRepo: Repository<User>){}

  async findAll(){
    return this.userRepo.find();
  }

  async findOne(id: number) {
    return this.userRepo.findOneBy({ id });
  }

  async create(payload: CreateUserDto) {
    const user = this.userRepo.create(payload);
    return this.userRepo.save(user);
  }

  async update(id: number, payload: UpdateUserDto) {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) return null;
    this.userRepo.merge(user, payload);
    return this.userRepo.save(user);
  }

  async remove(id: number) {
    const user = await this.userRepo.findOneBy({ id });
    if (!user) return null;
    await this.userRepo.remove(user);
    return { deleted: true };
  }
}
