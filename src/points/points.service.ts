import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { CheckInRecord } from './entities/check-in-record.entity';
import { PointTransaction } from './entities/point-transaction.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class PointsService {
  constructor(
    @InjectRepository(CheckInRecord)
    private checkInRepository: Repository<CheckInRecord>,
    @InjectRepository(PointTransaction)
    private transactionRepository: Repository<PointTransaction>,
    private usersService: UsersService,
    private dataSource: DataSource,
  ) {}

  async checkIn(userId: string) {
    const today = new Date().toISOString().split('T')[0];

    const existing = await this.checkInRepository.findOne({
      where: { userId, checkInDate: today },
    });

    if (existing) {
      throw new BadRequestException('Already checked in today');
    }

    const points = 10; // Fixed points for demo

    // Transactional update
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Create check-in record
      const checkIn = this.checkInRepository.create({
        userId,
        checkInDate: today,
        pointsEarned: points,
      });
      await queryRunner.manager.save(checkIn);

      // 2. Create transaction record
      const transaction = this.transactionRepository.create({
        userId,
        amount: points,
        type: 'CHECK_IN',
        description: `Daily check-in for ${today}`,
      });
      await queryRunner.manager.save(transaction);

      // 3. Update user points
      const user = await this.usersService.findOneById(userId);
      if (user) {
        user.currentPoints += points;
        await queryRunner.manager.save(user);
      }

      await queryRunner.commitTransaction();
      return { message: 'Check-in successful', pointsEarned: points };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async getHistory(userId: string) {
    return this.transactionRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }
}
