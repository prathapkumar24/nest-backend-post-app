import { Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login() {
    return this.authService.login({
      id: 1,
      username: 'admin',
      role: 'ADMIN',
    });
  }

  @Get('roles')
  getRoles(){
    return this.authService.getRoles();
  }
}
