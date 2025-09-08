import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePrivilegeDto {
  @ApiProperty({
    example: 'create_employee',
    description: 'The name of the permission',
  })
  @IsString()
  @IsNotEmpty()
  name: string;
}
