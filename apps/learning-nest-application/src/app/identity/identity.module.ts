import { forwardRef, Module } from '@nestjs/common';
import { IdentityService } from './identity.service';
import { IdentityController } from './identity.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IdentityEntity } from './entities/identity.entity';
import { UserModule } from '../user/user.module';

@Module({
  imports:[
    TypeOrmModule.forFeature([IdentityEntity])

  ],
  controllers: [IdentityController],
  providers: [IdentityService],
})
export class IdentityModule {}
