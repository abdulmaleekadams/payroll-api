import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class EnrollmentResendOtpDto {
  @ApiProperty()
  @IsString()
  otpRef: string;
}
