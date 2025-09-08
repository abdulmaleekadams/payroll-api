import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class FindEmployeeByEmailDto {
  @ApiProperty({
    example: 1,
    description: 'Account identifier email',
  })
  @IsEmail()
  email: string;
}
