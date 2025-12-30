import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';

export class AdminCreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsBoolean()
  isCompleted?: boolean;

  @IsNumber()
  userId: number;
}

