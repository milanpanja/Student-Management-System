import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { IdentityEntity } from '../../identity/entities/identity.entity';
import { BaseEntity } from '../../base.entity';

@Entity({ name: 'user' })
export class UserEntity extends BaseEntity {
  @Column({ name: 'first_name', length: 15, nullable: false })
  firstName!: string;

  @Column({ name: 'middle_name', length: 10, nullable: true })
  middleName?: string;

  @Column({ name: 'last_name', length: 15, nullable: false })
  lastName!: string;

  @Column({ name: 'email_id', unique: true })
  emailId!: string;
  
  @OneToMany(() => IdentityEntity, (id) => id.user, {cascade:true})
  ids!: IdentityEntity[];


}
