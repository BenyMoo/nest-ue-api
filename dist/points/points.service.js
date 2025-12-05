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
exports.PointsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const check_in_record_entity_1 = require("./entities/check-in-record.entity");
const point_transaction_entity_1 = require("./entities/point-transaction.entity");
const users_service_1 = require("../users/users.service");
let PointsService = class PointsService {
    checkInRepository;
    transactionRepository;
    usersService;
    dataSource;
    constructor(checkInRepository, transactionRepository, usersService, dataSource) {
        this.checkInRepository = checkInRepository;
        this.transactionRepository = transactionRepository;
        this.usersService = usersService;
        this.dataSource = dataSource;
    }
    async checkIn(userId) {
        const today = new Date().toISOString().split('T')[0];
        const existing = await this.checkInRepository.findOne({
            where: { userId, checkInDate: today },
        });
        if (existing) {
            throw new common_1.BadRequestException('Already checked in today');
        }
        const points = 10;
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const checkIn = this.checkInRepository.create({
                userId,
                checkInDate: today,
                pointsEarned: points,
            });
            await queryRunner.manager.save(checkIn);
            const transaction = this.transactionRepository.create({
                userId,
                amount: points,
                type: 'CHECK_IN',
                description: `Daily check-in for ${today}`,
            });
            await queryRunner.manager.save(transaction);
            const user = await this.usersService.findOneById(userId);
            if (user) {
                user.currentPoints += points;
                await queryRunner.manager.save(user);
            }
            await queryRunner.commitTransaction();
            return { message: 'Check-in successful', pointsEarned: points };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getHistory(userId) {
        return this.transactionRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }
};
exports.PointsService = PointsService;
exports.PointsService = PointsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(check_in_record_entity_1.CheckInRecord)),
    __param(1, (0, typeorm_1.InjectRepository)(point_transaction_entity_1.PointTransaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        users_service_1.UsersService,
        typeorm_2.DataSource])
], PointsService);
//# sourceMappingURL=points.service.js.map