import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GetCompanyDto {
  @ApiProperty({
    example: 'example-tech',
    description: 'The slug of the company.',
  })
  @IsString()
  slug: string;
}
