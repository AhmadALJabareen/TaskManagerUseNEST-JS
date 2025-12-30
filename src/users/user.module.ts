import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { User } from './user.entity';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forFeature([User]),
  JwtModule.registerAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService)=> ({
      global: true,
      secret: config.get('JWT_SECRET'),
      signOptions: {
        expiresIn: config.get('JWT_EXPIRES_IN') ,
      },
    }),
  }),
],
  controllers: [UserController],
  providers: [UserService], 
  exports: [JwtModule, UserService],
})
export class UserModule {}
