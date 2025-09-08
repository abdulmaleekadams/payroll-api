import { Module } from '@nestjs/common';
import { AuthTokenService } from './auth-token.service';

@Module({
  imports: [],
  controllers: [],
  providers: [AuthTokenService],
  exports: [AuthTokenService],
})
export class AuthTokenModule {}
