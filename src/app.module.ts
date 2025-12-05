import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PointsModule } from './points/points.module';
import { MembershipModule } from './membership/membership.module';
import { User } from './users/entities/user.entity';
import { CheckInRecord } from './points/entities/check-in-record.entity';
import { PointTransaction } from './points/entities/point-transaction.entity';
import { MembershipTier } from './membership/entities/membership-tier.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [User, CheckInRecord, PointTransaction, MembershipTier],
        synchronize: false,
        ssl:
          configService.get<string>('DB_SSL_REJECT_UNAUTHORIZED') === 'true'
            ? { rejectUnauthorized: true }
            : null,
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    PointsModule,
    MembershipModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
