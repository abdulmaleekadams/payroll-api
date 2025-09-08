import { ApiProperty } from "@nestjs/swagger";
import { Allow } from "class-validator";

export class GoogleAuthDto {
  @ApiProperty({
    example: "dfghjkerfbfrnefjreuyd56773#!@28329",
  })
  @Allow()
  googleToken: string;
}
