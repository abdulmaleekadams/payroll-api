import { Module } from '@nestjs/common';
import { AuthTokenService } from 'src/auth-token/auth-token.service';
import { AuthorizationRequestMakerModule } from 'src/common/maker/authorization-request.maker.module';
import { DatabaseModule } from 'src/database/database.module';
import { RegionController } from './region.controller';
import { RegionService } from './region.service';

@Module({
  imports: [DatabaseModule, AuthorizationRequestMakerModule],
  providers: [RegionService, AuthTokenService],
  controllers: [RegionController],
  exports: [RegionService],
})
export class RegionModule {}
