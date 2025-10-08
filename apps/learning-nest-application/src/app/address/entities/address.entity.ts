import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from "typeorm";
import { BaseEntity } from "../../base.entity";
import { StudentEntity } from "../../student/entities/student.entity";

@Entity({ name: 'address' })
export class AddressEntity extends BaseEntity {

    @Column({ name: 'state', length: 20 })
    state!: string

    @Column({ name: 'city', length: 20 })
    city!: string

    @Column({ name: 'pin_code' })
    pinCode!: string

    @Column({ name: 'address_line_1', length: 200 })
    addressLine1!: string

    @Column({ name: 'address_line_2', length: 200, nullable: true })
    addressLine2?: string

    @Column({ name: 'land_mark', length: 20 })
    landMark!: string

    @Column({ name: 'post_office', length: 20 })
    postOffice!: string

    @Column({ name: 'district', length: 30 })
    district!: string

    @ManyToOne(() => StudentEntity, student => student.address,{ onDelete: 'CASCADE'})
    @JoinColumn({name : 'student_id'})
    student!: StudentEntity

}

