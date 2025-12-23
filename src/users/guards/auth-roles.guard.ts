import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { PayloadType } from "../../utils/types";
import { Reflector } from "@nestjs/core";
import { UserType } from "../../utils/enums";
import { UserService } from "../user.service";


@Injectable()
export class AuthRolesGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly config: ConfigService,
        private readonly reflector: Reflector,
        private readonly usersService: UserService
    ) { }

    async canActivate(context: ExecutionContext) {
        const roles: UserType[] = this.reflector.getAllAndOverride('roles',
            [context.getHandler(), context.getClass()]);

        if (!roles || roles.length === 0) return false;

        const request: Request = context.switchToHttp().getRequest();
        const [type, token] = request.headers.authorization?.split(" ") ?? [];
        if (token && type === "Bearer") {
            try {
                const payload: PayloadType = await this.jwtService.verifyAsync(
                    token,
                    {
                        secret: this.config.get<string>("JWT_SECRET")
                    }
                );

                const user = await this.usersService.getCurrentUser(payload.id);
                if (!user) return false;

                if (roles.includes(user.role as UserType)) {
                    request["user"] = payload;
                    return true;
                }
            } catch (error) {
                throw new UnauthorizedException("access denied, invalid token");
            }
        } else {
            throw new UnauthorizedException("access denied, no token provided");
        }

        return false;
    }
}