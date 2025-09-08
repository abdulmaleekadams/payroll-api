import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { CreateEmployeeGroupDto } from './create-employee-group.dto';

export class UpdateEmployeeGroupDto extends PartialType(
  CreateEmployeeGroupDto,
) {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  id: string;
}
