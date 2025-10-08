import { Column, Entity, OneToMany, OneToOne } from "typeorm";
import { BaseEntity } from "../../base.entity";
import { AddressEntity } from "../../address/entities/address.entity";
import { EducationEntity } from "../../education/entities/education.entity";

@Entity({ name: 'student' })
export class StudentEntity extends BaseEntity {

    @Column({ name: 'first_name', length: 15 })
    firstName!: string

    @Column({ name: 'middle_name', length: 15, nullable: true })
    middleName?: string

    @Column({ name: 'last_name', length: 15 })
    lastName!: string

    @Column({ name: 'email_id', unique: true })
    emailId!: string

    @Column({ name: 'primary_contact', unique: true })
    primaryContact!: string

    @Column({ name: 'secondary_contact', unique: true, nullable: true })
    secondaryContact?: string

    @Column({ name: 'aadhaar_id', unique: true })
    aadhaarId!: string

    @Column({ name: 'voter_id', unique: true, nullable: true })
    voterId?: string

    @Column({ name: 'pan_id', unique: true })
    panId!: string

    @OneToMany(() => AddressEntity, address => address.student, { cascade: true })
    address!: AddressEntity[]

    @OneToMany(() => EducationEntity, edu => edu.student, { cascade: true })
    educations!: EducationEntity[]

}

