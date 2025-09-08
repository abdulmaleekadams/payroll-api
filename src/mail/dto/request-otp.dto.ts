import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class RequestOtpDto {
  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'VERIFY_EMAIL' })
  @IsString()
  purpose: string;
}
