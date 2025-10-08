import {
    Column,
    CreateDateColumn,
    PrimaryGeneratedColumn,
} from 'typeorm';

export abstract class BaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @Column({ name: 'created_by',nullable:true })
    createdBy: string;

    @Column({ name: 'deleted_at', nullable: true })
    deletedAt?: Date;

    @Column({ name: 'deleted_by', nullable: true })
    deletedBy?: string;

    @Column({ name: 'updated_at', nullable: true })
    updatedAt?: Date;

    @Column({ name: 'updated_by', nullable: true })
    updatedBy?: string;
}
