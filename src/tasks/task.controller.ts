import { Controller, Post, Body, UseGuards, Get, Param, Patch, Delete } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { AdminCreateTaskDto } from './dtos/admin-create-task.dto';
import { CurrentUser } from '../users/decorators/current-user.decorator';
import type { PayloadType } from '../utils/types';
import { Roles } from '../users/decorators/user-role.decorator';
import { UserType } from '../utils/enums';
import { AuthRolesGuard } from '../users/guards/auth-roles.guard';
import { UpdateTaskDto } from './dtos/update-task.dto';

@Controller('/api/tasks')
export class TaskController {
    constructor(private readonly taskService: TaskService) { }

    // ===== USER =====

    @Roles(UserType.USER)
    @UseGuards(AuthRolesGuard)
    @Patch(':id')
    updateMyTask(
        @Param('id') id: number,
        @Body() body: UpdateTaskDto,
        @CurrentUser() user: PayloadType,
    ) {
        return this.taskService.updateMyTask(+id, user.id, body);
    }

    @Roles(UserType.USER)
    @UseGuards(AuthRolesGuard)
    @Delete(':id')
    deleteMyTask(
        @Param('id') id: number,
        @CurrentUser() user: PayloadType,
    ) {
        return this.taskService.deleteMyTask(+id, user.id);
    }
    @Roles(UserType.USER)
    @UseGuards(AuthRolesGuard)
    @Post()
    createMyTask(@Body() body: CreateTaskDto,@CurrentUser() user: PayloadType) {
        return this.taskService.createTaskForCurrentUser(body, user.id);
    }


    @Roles(UserType.USER)
    @UseGuards(AuthRolesGuard)
    @Get('/me')
    getMyTasks(@CurrentUser() user: PayloadType) {
        return this.taskService.getMyTasks(user.id);
    }


    // ===== ADMIN =====

    @Roles(UserType.ADMIN)
    @UseGuards(AuthRolesGuard)
    @Post('/admin')
    createTaskByAdmin(@Body() body: AdminCreateTaskDto) {
        console.log(body);
        return this.taskService.createTaskByAdmin(body);
    }

    @Roles(UserType.ADMIN)
    @UseGuards(AuthRolesGuard)
    @Get('/admin/all')
    getAllTasks() {
        return this.taskService.getAllTasks();
    }

    @Roles(UserType.ADMIN)
    @UseGuards(AuthRolesGuard)
    @Patch('/admin/:id')
    adminUpdateTask(@Param('id') id: number,@Body() body: UpdateTaskDto) {
        return this.taskService.adminUpdateTask(+id, body);
    }

    @Roles(UserType.ADMIN)
    @UseGuards(AuthRolesGuard)
    @Delete('/admin/:id')
    adminDeleteTask(@Param('id') id: number) {
        return this.taskService.adminDeleteTask(+id);
    }

}
