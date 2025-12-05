import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PointsController } from './points.controller';
import { PointsService } from './points.service';
import { CheckInRecord } from './entities/check-in-record.entity';
import { PointTransaction } from './entities/point-transaction.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([CheckInRecord, PointTransaction]),
    UsersModule,
  ],
  controllers: [PointsController],
  providers: [PointsService],
})
export class PointsModule {}
