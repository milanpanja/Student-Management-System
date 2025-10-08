import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { StudentEntity } from "../../student/entities/student.entity";
import { BaseEntity } from "../../base.entity";

@Entity({ name: 'education' })
export class EducationEntity extends BaseEntity{

    @Column({ name: 'category', length: 20 })
    category!: string

    @Column({ name: 'specialization', length: 20 })
    specialization!: string

    @Column({ name: 'percentage' })
    percentage!: string

    @Column({ name: 'grade' })
    grade!: string

    @Column({ name: 'completion_year' })
    completionYear!: string

    @Column({ name: 'college_university', length: 100 })
    collegeUniversity!: string

    @Column({ name: 'status' })
    status!: string

    @ManyToOne(() => StudentEntity, student => student.educations,{ onDelete: 'CASCADE'})
    @JoinColumn({name : 'student_id'})
    student!: StudentEntity
}

