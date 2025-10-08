import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { UserEntity } from './entities/user.entity';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]), 
    forwardRef(() => IdentityModule),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
