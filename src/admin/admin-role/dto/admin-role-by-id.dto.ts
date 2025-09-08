import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AdminRoleByIdDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Role is required' })
  roleId: string;
}
