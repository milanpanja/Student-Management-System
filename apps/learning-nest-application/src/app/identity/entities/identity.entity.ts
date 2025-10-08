import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { IdTypeEnum } from '../identity.model';
import { UserEntity } from '../../user/entities/user.entity';

@Entity({ name: 'ids' })
export class IdentityEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'id_number', unique: true })
    idNumber!: string;

    @Column({
        name: 'id_type',
        type: 'enum',
        enum: IdTypeEnum,

    })
    idType!: IdTypeEnum;

    @ManyToOne(() => UserEntity, (user) => user.ids,{ onDelete: 'CASCADE'})
    @JoinColumn({ name: 'user_id' })
    user!: UserEntity;
    student: any;

}
