import { Injectable } from '@nestjs/common';
import { CreateIdentityDto } from './dto/create-identity.dto';
import { UpdateIdentityDto } from './dto/update-identity.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { IdentityEntity } from './entities/identity.entity';
import { Repository } from 'typeorm';

@Injectable()
export class IdentityService {
  constructor(
    @InjectRepository(IdentityEntity)
    private readonly identityRepo: Repository<IdentityEntity>
  ) { }
  create(createIdentityDto: CreateIdentityDto) {
    const identity = this.identityRepo.create(createIdentityDto);
    return this.identityRepo.save(identity);
  }


  findAll() {
    return `This action returns all identity`;
  }

  findOne(id: number) {
    return `This action returns a #${id} identity`;
  }

  update(id: number, updateIdentityDto: UpdateIdentityDto) {
    return `This action updates a #${id} identity`;
  }

  remove(id: number) {
    return `This action removes a #${id} identity`;
  }
}
