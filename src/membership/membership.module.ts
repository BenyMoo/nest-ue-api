import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MembershipController } from './membership.controller';
import { MembershipService } from './membership.service';
import { MembershipTier } from './entities/membership-tier.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([MembershipTier]), UsersModule],
  controllers: [MembershipController],
  providers: [MembershipService],
})
export class MembershipModule {}
