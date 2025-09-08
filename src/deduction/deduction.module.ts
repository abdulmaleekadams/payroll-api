import { Module } from '@nestjs/common';
import { AuthTokenService } from 'src/auth-token/auth-token.service';
import { AuthorizationRequestMakerModule } from 'src/common/maker/authorization-request.maker.module';
import { DatabaseModule } from 'src/database/database.module';
import { DeductionController } from './deduction.controller';
import { DeductionService } from './deduction.service';

@Module({
  imports: [DatabaseModule, AuthorizationRequestMakerModule],
  providers: [DeductionService, AuthTokenService],
  controllers: [DeductionController],
})
export class DeductionModule {}
