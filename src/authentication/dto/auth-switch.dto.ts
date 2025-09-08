import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class AuthSwitchDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  companyId?: string;
}
