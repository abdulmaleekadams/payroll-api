import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { CreateContractTypeDto } from './create-contact-type.dto';

export class UpdateContractTypeDto extends PartialType(CreateContractTypeDto) {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  id: string;
}
