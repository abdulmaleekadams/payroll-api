import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { CreateSubBranchDto } from './create-sub-branch.dto';

export class UpdateSubBranchDto extends PartialType(CreateSubBranchDto) {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
