import { IsEnum, IsNotEmpty, IsString, Length } from "class-validator";
import { IdTypeEnum } from "../identity.model";

export class CreateIdentityDto {
  @IsString()
  idNumber!: string;

  @IsEnum(IdTypeEnum)
  idType!: IdTypeEnum
}

