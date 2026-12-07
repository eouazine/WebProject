import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from './auth.service';

//STRATEGIE D'AUTHENTIFICATION PAR IDENTIFIANT (ICI L'ID DU USER) ET MOT DE PASSE
@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {

  constructor(
    private authService: AuthService
  ) {
    super();
  }

  //LA SIGNATURE DE validate EST IMPOSEE PAR PASSPORT QUI CHERCHE CETTE METHODE
  async validate(username: string, password: string): Promise<any> {
    const user: any = await this.authService.validateUser(+username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
