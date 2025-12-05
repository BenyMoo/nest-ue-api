import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { MembershipTier } from './entities/membership-tier.entity';
import { UsersService } from '../users/users.service';
import { PointTransaction } from '../points/entities/point-transaction.entity';

@Injectable()
export class MembershipService {
  constructor(
    @InjectRepository(MembershipTier)
    private tierRepository: Repository<MembershipTier>,
    private usersService: UsersService,
    private dataSource: DataSource,
  ) {}

  async getTiers() {
    return this.tierRepository.find();
  }

  async redeem(userId: string, tierId: number) {
    const tier = await this.tierRepository.findOne({ where: { id: tierId } });
    if (!tier) {
      throw new NotFoundException('Membership tier not found');
    }

    const user = await this.usersService.findOneById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.currentPoints < tier.costPoints) {
      throw new BadRequestException('Insufficient points');
    }

    // Transactional update
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Deduct points
      user.currentPoints -= tier.costPoints;

      // 2. Update membership
      user.membershipLevel = tier.level;

      // Calculate expiry
      const now = new Date();
      const expiry = new Date(
        now.getTime() + tier.durationDays * 24 * 60 * 60 * 1000,
      );
      user.membershipExpireAt = expiry;

      await queryRunner.manager.save(user);

      // 3. Record transaction
      const transaction = new PointTransaction();
      transaction.userId = userId;
      transaction.amount = -tier.costPoints;
      transaction.type = 'REDEEM';
      transaction.description = `Redeemed membership: ${tier.name}`;

      await queryRunner.manager.save(transaction);

      await queryRunner.commitTransaction();
      return {
        message: 'Membership redeemed successfully',
        newLevel: tier.name,
        expiresAt: expiry,
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }
}
