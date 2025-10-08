import { Type } from "class-transformer"
import { IsArray, IsEmail, IsOptional, IsString, Length, ValidateNested } from "class-validator"
import { CreateEducationDto } from "../../education/dto/create-education.dto"
import { CreateAddressDto } from "../../address/dto/create-address.dto"

export class CreateStudentDto {

    @Length(2, 15)
    firstName!: string

    @IsOptional()
    @Length(2, 15)
    middleName?: string

    @Length(2, 15)
    lastName!: string

    @IsEmail()
    emailId!: string

    @IsString()
    primaryContact!: string

    @IsOptional()
    @IsString()
    secondaryContact?: string

    @IsString()
    aadhaarId!: string

    @IsOptional()
    @IsString()
    voterId?: string

    @IsString()
    panId!: string

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateEducationDto)
    educations!: CreateEducationDto[]

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateAddressDto)
    @ValidateNested()
    address!: CreateAddressDto[]


}
