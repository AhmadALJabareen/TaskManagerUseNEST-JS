import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';

import { Task } from './tasks/task.entity';
import { UserModule } from './users/user.module';
import { TaskModule } from './tasks/task.module';
import { ConfigModule } from '@nestjs/config'
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Task],
      synchronize: true,
    }),
    UserModule, TaskModule,
    ConfigModule.forRoot({
      isGlobal: true, envFilePath: '.env.development'
    })
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
