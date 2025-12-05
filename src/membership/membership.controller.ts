import { Controller, Post, Get, Body } from '@nestjs/common';
import { MembershipService } from './membership.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('membership')
@Controller('membership')
export class MembershipController {
  constructor(private readonly membershipService: MembershipService) {}

  @Get('tiers')
  @ApiOperation({ summary: 'Get available membership tiers' })
  getTiers() {
    return this.membershipService.getTiers();
  }

  @Post('redeem')
  @ApiOperation({ summary: 'Redeem points for membership' })
  redeem(@Body('userId') userId: string, @Body('tierId') tierId: number) {
    return this.membershipService.redeem(userId, tierId);
  }
}
