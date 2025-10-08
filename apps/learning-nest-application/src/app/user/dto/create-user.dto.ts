import { IsArray, IsEmail, IsOptional, Length, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateIdentityDto } from '../../identity/dto/create-identity.dto';

export class CreateUserDto {
  @Length(2, 15)
  firstName: string;

  @IsOptional()
  @Length(2, 10)
  middleName?: string;

  @Length(2, 15)
  lastName: string;

  @IsEmail()
  emailId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateIdentityDto)
  ids: CreateIdentityDto[];
}
