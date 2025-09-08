import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class DeleteDepartmentDto {
  @ApiProperty()
  @IsString()
  @MaxLength(255)
  id: string;
}
