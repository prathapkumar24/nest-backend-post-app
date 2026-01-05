import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Prisma } from "src/generated/prisma/client";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService, private prisma: PrismaService) {}

  login(user: any) {
    return {
      access_token: this.jwtService.sign(user),
    };
  }

  getRoles() {
    return this.prisma.role.findMany();
  }
}
