import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Association } from './association.entity';
import { AssociationInput } from './association.input';
import { User } from '../users/user.entity';
import { AssociationsService } from './associations.service';

@ApiTags('associations') //REGROUPE TOUS LES ENDPOINTS DE CE CONTROLEUR SOUS LE TAG associations DANS LA DOC SWAGGER
@Controller('associations')
export class AssociationsController {

    constructor(
        private service: AssociationsService
    ) {}

    @Get() //PERMET DE RECUPERER TOUTES LES ASSOCIATIONS DE LA BASE DE DONNEES
    async getAll(): Promise<Association[]> {
        return this.service.getAll();
    }

    @Get(':id/members') //PERMET DE RECUPERER LES MEMBRES D'UNE ASSOCIATION AVEC SON ID
    async getMembers(@Param() parameter: any): Promise<User[]> {
        const association = await this.service.getById(+parameter.id);
        if (!association) {
            throw new HttpException(`Could not find an association with the id ${parameter.id}`, HttpStatus.NOT_FOUND); // EN ANGLAIS POUR COLLER AVEC LE MESSAGE D'ERREUR DE USER
        }
        return this.service.getMembers(+parameter.id);
    }

    @Get(':id') //PERMET DE RECUPERER UNE ASSOCIATION AVEC SON ID
    async getById(@Param() parameter: any): Promise<Association> {
        const association = await this.service.getById(+parameter.id);
        if (!association) {
            throw new HttpException(`Could not find an association with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return association;
    }

    @Post() //PERMET DE RAJOUTER UNE ASSOCIATION DANS LA BASE DE DONNEES
    async create(@Body() input: AssociationInput): Promise<Association> {
        return this.service.create(input.idUsers, input.name);
    }

    @Put(':id') //PERMET DE MODIFIER LES MEMBRES ET/OU LE NOM D'UNE ASSOCIATION
    async update(@Param() parameter: any, @Body() input: AssociationInput): Promise<Association> {
        const association = await this.service.getById(+parameter.id);
        if (!association) {
            throw new HttpException(`Could not find an association with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return this.service.update(+parameter.id, input.idUsers, input.name);
    }

    @Delete(':id') //PERMET DE SUPPRIMER UNE ASSOCIATION AVEC SON ID
    async delete(@Param() parameter: any): Promise<boolean> {
        const association = await this.service.getById(+parameter.id);
        if (!association) {
            throw new HttpException(`Could not find an association with the id ${parameter.id}`, HttpStatus.NOT_FOUND);
        }
        return this.service.delete(+parameter.id);
    }

}
