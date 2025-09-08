import { Module } from '@nestjs/common';
import { AuthTokenService } from 'src/auth-token/auth-token.service';
import { AuthorizationRequestMakerModule } from 'src/common/maker/authorization-request.maker.module';
import { DatabaseModule } from 'src/database/database.module';
import { AllowanceController } from './allowance.controller';
import { AllowanceService } from './allowance.service';

@Module({
  imports: [DatabaseModule, AuthorizationRequestMakerModule],
  providers: [AllowanceService, AuthTokenService],
  controllers: [AllowanceController],
})
export class AllowanceModule {}
