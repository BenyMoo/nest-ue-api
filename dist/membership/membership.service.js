"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MembershipService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const membership_tier_entity_1 = require("./entities/membership-tier.entity");
const users_service_1 = require("../users/users.service");
const point_transaction_entity_1 = require("../points/entities/point-transaction.entity");
let MembershipService = class MembershipService {
    tierRepository;
    usersService;
    dataSource;
    constructor(tierRepository, usersService, dataSource) {
        this.tierRepository = tierRepository;
        this.usersService = usersService;
        this.dataSource = dataSource;
    }
    async getTiers() {
        return this.tierRepository.find();
    }
    async redeem(userId, tierId) {
        const tier = await this.tierRepository.findOne({ where: { id: tierId } });
        if (!tier) {
            throw new common_1.NotFoundException('Membership tier not found');
        }
        const user = await this.usersService.findOneById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (user.currentPoints < tier.costPoints) {
            throw new common_1.BadRequestException('Insufficient points');
        }
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            user.currentPoints -= tier.costPoints;
            user.membershipLevel = tier.level;
            const now = new Date();
            const expiry = new Date(now.getTime() + tier.durationDays * 24 * 60 * 60 * 1000);
            user.membershipExpireAt = expiry;
            await queryRunner.manager.save(user);
            const transaction = new point_transaction_entity_1.PointTransaction();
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
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
};
exports.MembershipService = MembershipService;
exports.MembershipService = MembershipService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(membership_tier_entity_1.MembershipTier)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        users_service_1.UsersService,
        typeorm_2.DataSource])
], MembershipService);
//# sourceMappingURL=membership.service.js.map