import { IsString, Length } from "class-validator"

export class CreateEducationDto {

    @Length(2, 20)
    category!: string

    @Length(2, 20)
    specialization!: string

    @IsString()
    percentage!: string

    @IsString()
    grade!: string

    @IsString()
    completionYear!: string

    @Length(10, 100)
    collegeUniversity!: string

    @IsString()
    status!: string
}
