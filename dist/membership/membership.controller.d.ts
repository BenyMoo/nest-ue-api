import { MembershipService } from './membership.service';
export declare class MembershipController {
    private readonly membershipService;
    constructor(membershipService: MembershipService);
    getTiers(): Promise<import("./entities/membership-tier.entity").MembershipTier[]>;
    redeem(userId: string, tierId: number): Promise<{
        message: string;
        newLevel: string;
        expiresAt: Date;
    }>;
}
