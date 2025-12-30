import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { User } from '../users/user.entity';
import { CreateTaskDto } from './dtos/create-task.dto';
import { AdminCreateTaskDto } from './dtos/admin-create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';

@Injectable()
export class TaskService {

    constructor(
        @InjectRepository(Task)
        private readonly taskRepo: Repository<Task>,

        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
    ) { }

    // ===== ADMIN =====
    public async createTaskByAdmin(dto: AdminCreateTaskDto): Promise<Task> {
        const user = await this.userRepo.findOne({ where: { id: dto.userId } });
        if (!user) throw new NotFoundException('User not found');

        const task = this.taskRepo.create({
            title: dto.title.toLocaleLowerCase(),
            description: dto.description,
            isCompleted: false,
            user,
        });

        return this.taskRepo.save(task);
    }

    public async getAllTasks(): Promise<Task[]> {
        return this.taskRepo.find({
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }

    public async adminUpdateTask(taskId: number,dto: UpdateTaskDto,): Promise<Task> {
        const task = await this.taskRepo.findOne({
            where: { id: taskId },
            relations: ['user'],
        });

        if (!task) throw new NotFoundException('Task not found');

        Object.assign(task, dto);
        return this.taskRepo.save(task);
    }

    public async adminDeleteTask(taskId: number): Promise<void> {
        const task = await this.taskRepo.findOne({ where: { id: taskId } });
        if (!task) throw new NotFoundException('Task not found');

        await this.taskRepo.remove(task);
    }


    // ===== USER =====

    public async createTaskForCurrentUser(dto: CreateTaskDto, userId: number): Promise<Task> {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');

        const task = this.taskRepo.create({
            ...dto,
            isCompleted: false,
            user,
        });

        return this.taskRepo.save(task);
    }

    public async getMyTasks(userId: number): Promise<Task[]> {
        return this.taskRepo.find({
            where: { user: { id: userId } },
            relations: ['user'],
        });
    }


    public async updateMyTask(taskId: number, userId: number, dto: UpdateTaskDto,): Promise<Task> {
        const task = await this.taskRepo.findOne({
            where: { id: taskId },
            relations: ['user'],
        });

        if (!task) throw new NotFoundException('Task not found');

        if (task.user.id !== userId) {
            throw new ForbiddenException('You can update only your tasks');
        }

        Object.assign(task, dto);
        return this.taskRepo.save(task);
    }

    public async deleteMyTask(taskId: number, userId: number): Promise<void> {
        const task = await this.taskRepo.findOne({
            where: { id: taskId },
            relations: ['user'],
        });

        if (!task) throw new NotFoundException('Task not found');

        if (task.user.id !== userId) {
            throw new ForbiddenException('You can delete only your tasks');
        }

        await this.taskRepo.remove(task);
    }
}



