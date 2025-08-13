import { Controller, Get, Post, UseGuards,Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { User } from './user.entity';
import { UserService } from './user.service';
// import { AuthService } from '../auth/auth.service';

@Controller('user')
export class UserController {
  constructor() {}

  // @Post("/login")
  // @UseGuards(AuthGuard("local"))
  // login(@Request() req): any {
  //   let token = this.authService.generateToken(req.body);
  //   return token;
  // }
}
