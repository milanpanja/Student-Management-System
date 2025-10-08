import { IsOptional, IsString, Length } from "class-validator"

export class CreateAddressDto {

    @Length(3, 20)
    state!: string

    @Length(3, 20)
    city!: string

    @IsString()
    pinCode!: string

    @Length(10, 200)
    addressLine1!: string

    @IsOptional()
    @Length(10, 200)
    addressLine2?: string

    @Length(3, 20)
    landMark!: string

    @Length(3, 20)
    postOffice!: string

    @Length(3, 20)
    district!: string
}
