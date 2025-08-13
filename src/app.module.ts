import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/dataabse.module';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from 'roles/role.guard';
import { RatehawkService } from './formalService/ratehawk.service';
import { HotelsBedsCron } from './formalService/hotelBeds.Servie';
// import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [DatabaseModule, ConfigModule.forRoot({
    isGlobal: true
  }), UserModule, DashboardModule, AuthModule
  ],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_GUARD,
    useClass: RolesGuard,
  },RatehawkService,HotelsBedsCron],
})
export class AppModule {}
