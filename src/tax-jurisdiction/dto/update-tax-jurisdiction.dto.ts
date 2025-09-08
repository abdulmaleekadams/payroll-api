import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateTaxJurisdictionDto } from './create-tax-jurisdiction.dto';

export class UpdateTaxJurisdictionDto extends PartialType(
  CreateTaxJurisdictionDto,
) {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  id: string;
}
