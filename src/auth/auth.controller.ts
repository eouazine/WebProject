import { Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

    constructor(
        private authService: AuthService
    ) {}

    //LA GARDE 'local' VERIFIE LE COUPLE ID/MOT DE PASSE AVANT D'EXECUTER LA METHODE
    @UseGuards(AuthGuard('local'))
    @Post('login')
    async login(@Request() request: any) {
        return this.authService.login(request.user);
    }
}
