import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth/auth.service';
import { get } from 'http';
import { RatehawkService } from './formalService/ratehawk.service';
import { HotelsBedsCron } from './formalService/hotelBeds.Servie';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService,
    private readonly ratehawkService: RatehawkService,
    private readonly hotelsBedsCron: HotelsBedsCron
    ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }


  @UseGuards(AuthGuard('local'))
  @Post('auth/login')
  async login(@Request() req) {
    return this.authService.login(req.user)
  }
  @Get('/expedia')
  async expediaFuntion(){
    // return this.appService.expediaFunction()
  }
  @Get("/josn_data")
  async josnData(){
    return this.appService.jsonfileupdate()
  }
  @Get("/ratehawk")
  async ratehawk(){
    return this.ratehawkService.ratehawkDataInsertStatic()
  }
  @Post("/hotelbeds")
  async hotelbeds(@Request() req){
    return this.hotelsBedsCron.hotelBedDataUpdate(req);
  }
}
