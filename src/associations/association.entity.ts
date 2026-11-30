import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Association {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToMany(() => User, { eager: true })
  @JoinTable()
  users: User[];

  @Column()
  name: string;
}
