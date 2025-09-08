import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DisbursePayrollDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsNotEmpty()
  id: string;
}
