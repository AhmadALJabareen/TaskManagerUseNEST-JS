import { Entity,Column,PrimaryGeneratedColumn,CreateDateColumn,UpdateDateColumn ,ManyToOne} from "typeorm";
import { User } from "../users/user.entity";
@Entity()
export class Task{
@PrimaryGeneratedColumn()
id:number;

@Column()
title:string;

@Column()
description:string;

@Column()
isCompleted:boolean;

@CreateDateColumn()
createdAt:Date;

@UpdateDateColumn()
updatedAt:Date;


@ManyToOne(()=>User,(user)=>user.tasks)
user:User;
}