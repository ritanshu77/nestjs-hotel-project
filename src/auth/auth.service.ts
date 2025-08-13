import { JwtService } from "@nestjs/jwt";
import { UserService } from "../user/user.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService, private userService: UserService) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.userService.getByUserName(username);
    if (user && user.password === pass) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId, roles: user.roles };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async generateToken(payload: any): Promise<string> {
    return this.jwtService.sign(payload);
  }
  
  async verfityToken(payload: any):Promise<string>{
    return this.jwtService.decode(payload);
  }
}
