import { Entity, PrimaryGeneratedColumn, Column,OneToMany } from 'typeorm';
import { Task } from '../tasks/task.entity';

@Entity({ name: 'users' })
export class User {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({type:'varchar',length:150,nullable:true})
  username: string;

  // @Column({ type: 'enum', enum: ['user', 'admin'], default: 'user' })
  @Column({default: 'user' })
  role: 'user' | 'admin';

  
  @OneToMany(()=>Task,(task)=>task.user)
  tasks:Task[];
}
