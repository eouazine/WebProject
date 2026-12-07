import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags } from '@nestjs/swagger';
import { User } from './user.entity';
import { UserInput } from './user.input';
import { UsersService } from './users.service';

@ApiTags('users') //REGROUPE TOUS LES ENDPOINTS DE CE CONTROLEUR SOUS LE TAG users DANS LA DOC SWAGGER
@Controller('users')
export class UsersController {

    constructor(
        private service: UsersService
    ) {}

    @UseGuards(AuthGuard('jwt')) //PROTEGE L'ENDPOINT : IL FAUT UN TOKEN JWT VALIDE DANS LE HEADER AUTHORIZATION
    @Get() //PERMET DE RECUPERER TOUS LES USERS DE LA BASE DE DONNEES
    async getAll(): Promise<User[]> {
        return this.service.getAll();
    }

    @UseGuards(AuthGuard('jwt')) //PROTEGE L'ENDPOINT : IL FAUT UN TOKEN JWT VALIDE DANS LE HEADER AUTHORIZATION
    @Get(':id') //PERMET DE RECUPERER UN USER AVEC SON ID
    async getById(@Param() parameter: any): Promise<User> {
        const user = await this.service.getById(+parameter.id);
        if (!user) {
            throw new HttpException(`Could not find a user with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return user;
    }

    @Post() //PERMET DE RAJOUTER UN USER DANS LA BASE DE DONNEES
    async create(@Body() input: UserInput): Promise<User> {
        return this.service.create(input.lastname, input.firstname, input.age, input.password);
    }

    @Put(':id') //PERMET DE MODIFIER LE NOM, LE PRENOM ET/OU L'AGE D'UN USER
    async update(@Param() parameter: any, @Body() input: UserInput): Promise<User> {
        const user = await this.service.getById(+parameter.id);
        if (!user) {
            throw new HttpException(`Could not find a user with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return this.service.update(+parameter.id, input.firstname, input.lastname, input.age);
    }

    @Delete(':id') //PERMET DE SUPPRIMER UN USER AVEC SON ID
    async delete(@Param() parameter: any): Promise<boolean> {
        const user = await this.service.getById(+parameter.id);
        if (!user) {
            throw new HttpException(`Could not find a user with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return this.service.delete(+parameter.id);
    }

}
