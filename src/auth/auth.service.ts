import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {

    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    //VERIFIE QUE LE MOT DE PASSE FOURNI CORRESPOND A CELUI DU USER DESIGNER PAR SON ID
    async validateUser(id: number, password: string): Promise<User> {
        const user = await this.usersService.getById(id);
        if (user === null || user === undefined) {
            return undefined;
        }
        const ok = await bcrypt.compare(password, user.password);
        return ok ? user : undefined;
    }

    //GENERE LE TOKEN JWT A PARTIR DE L'ID DU USER AUTHENTIFIE
    async login(user: any) {
        const payload = { username: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
