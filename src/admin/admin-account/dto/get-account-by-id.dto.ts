import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class GetAccountByIdDto {
  @ApiProperty({ description: 'The company ID', example: 'company_123' })
  @IsNumber()
  @IsNotEmpty({ message: 'companyId is required' })
  accountId: number;
}
