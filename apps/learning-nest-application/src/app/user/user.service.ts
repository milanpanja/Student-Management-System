import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) { }


  async create(createUserDto: CreateUserDto): Promise<UserEntity> {

    // Check if user already exists by email
    const existingUser = await this.userRepo.findOne({
      where: { emailId: createUserDto.emailId },
    });

    if (existingUser) {
      throw new ConflictException('Duplicate email found!');
    }

    const user = this.userRepo.create(createUserDto);
    return this.userRepo.save(user);
  }




  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
