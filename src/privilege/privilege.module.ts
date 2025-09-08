import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database/database.module';
import { PrivilegeController } from './privilege.controller';
import { PrivilegeService } from './privilege.service';

@Module({
  imports: [DatabaseModule],
  providers: [PrivilegeService],
  controllers: [PrivilegeController],
})
export class PrivilegeModule {}
