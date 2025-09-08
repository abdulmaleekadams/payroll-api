import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DeleteTaxJurisdictionDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
