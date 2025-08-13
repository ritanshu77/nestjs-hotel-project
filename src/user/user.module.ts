import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
@Module({
  controllers: [UserController],
  providers: [UserService], // FOR USE IN CONTROLLER
  exports:[UserService]  // FOR USE ANOTHER MODULE
})
export class UserModule {}
