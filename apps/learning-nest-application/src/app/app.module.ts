import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmDBSource } from '../datasource.config';

import { UserModule } from './user/user.module';
import { IdentityModule } from './identity/identity.module';
import { StudentModule } from './student/student.module';
import { AddressModule } from './address/address.module';
import { EducationModule } from './education/education.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(TypeOrmDBSource),
    UserModule,
    IdentityModule,
    StudentModule,
    AddressModule,
    EducationModule,
  ],
})
export class AppModule { }
