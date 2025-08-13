import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Role } from 'enums/role.enum';
import { Roles } from 'roles/roles.decorator';
// import { Throttle } from '@nestjs/throttler';


@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @UseGuards(JwtAuthGuard)
    // @Roles(Role.Admin)
    @Get("/dashboard_details")
    dashboardDetails(): any { 
        return this.dashboardService.dashboardDetails();
    }
}
