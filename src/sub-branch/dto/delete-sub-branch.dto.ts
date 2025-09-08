import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DeleteSubBranchDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
