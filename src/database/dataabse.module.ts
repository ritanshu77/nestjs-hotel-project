import { Module } from '@nestjs/common';
import { databaseProviders } from './dataabse.provider';

@Module({
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class DatabaseModule {}