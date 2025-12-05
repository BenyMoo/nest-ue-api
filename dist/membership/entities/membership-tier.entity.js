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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MembershipTier = void 0;
const typeorm_1 = require("typeorm");
let MembershipTier = class MembershipTier {
    id;
    name;
    level;
    costPoints;
    durationDays;
    privileges;
    createdAt;
};
exports.MembershipTier = MembershipTier;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MembershipTier.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], MembershipTier.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", Number)
], MembershipTier.prototype, "level", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cost_points' }),
    __metadata("design:type", Number)
], MembershipTier.prototype, "costPoints", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'duration_days' }),
    __metadata("design:type", Number)
], MembershipTier.prototype, "durationDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], MembershipTier.prototype, "privileges", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], MembershipTier.prototype, "createdAt", void 0);
exports.MembershipTier = MembershipTier = __decorate([
    (0, typeorm_1.Entity)('membership_tiers')
], MembershipTier);
//# sourceMappingURL=membership-tier.entity.js.map