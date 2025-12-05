import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { PointsService } from './points.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('points')
@Controller('points')
export class PointsController {
  constructor(private readonly pointsService: PointsService) {}

  @Post('check-in')
  @ApiOperation({ summary: 'Daily check-in' })
  checkIn(@Body('userId') userId: string) {
    return this.pointsService.checkIn(userId);
  }

  @Get('history/:userId')
  @ApiOperation({ summary: 'Get points history' })
  getHistory(@Param('userId') userId: string) {
    return this.pointsService.getHistory(userId);
  }
}
