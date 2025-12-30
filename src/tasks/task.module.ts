import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { User } from '../users/user.entity';
import { UserModule } from '../users/user.module';



@Module({
  imports: [TypeOrmModule.forFeature([Task, User]),UserModule],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}

