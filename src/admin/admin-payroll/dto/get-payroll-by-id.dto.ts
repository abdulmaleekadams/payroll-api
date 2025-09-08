import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetPayrollByIdDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Payroll ID is required' })
  payrollId: string;
}
