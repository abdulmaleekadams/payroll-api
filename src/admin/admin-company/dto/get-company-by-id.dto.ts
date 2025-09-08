import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetCompanyByIdDto {
  @ApiProperty({ description: 'The company ID', example: 'company_123' })
  @IsString()
  @IsNotEmpty({ message: 'companyId is required' })
  companyId: string;
}
