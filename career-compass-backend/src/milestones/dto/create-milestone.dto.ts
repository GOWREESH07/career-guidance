import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateMilestoneDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
