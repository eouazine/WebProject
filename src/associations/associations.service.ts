import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Association } from './association.entity';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class AssociationsService {

    constructor(
        @InjectRepository(Association)
        private repository: Repository<Association>,
        private service: UsersService
    ) {}

    //PERMET DE RECUPERER TOUTES LES ASSOCIATIONS DE LA BASE DE DONNEES
    getAll(): Promise<Association[]> {
        return this.repository.find();
    }

    //PERMET DE RECUPERER UNE ASSOCIATION AVEC SON ID
    getById(id: number): Promise<Association> {
        return this.repository.findOneBy({ id: id });
    }

    //PERMET DE RAJOUTER UNE ASSOCIATION DANS LA BASE DE DONNEES
    async create(idUsers: number[], name: string): Promise<Association> {
        const users = await Promise.all(idUsers.map(idUser => this.service.getById(idUser)));
        const newAssociation = this.repository.create({ users: users, name: name });
        return this.repository.save(newAssociation);
    }

    //PERMET DE MODIFIER LES MEMBRES ET/OU LE NOM D'UNE ASSOCIATION
    async update(id: number, idUsers: number[], name: string): Promise<Association> {
        const association = await this.getById(id);
        if (idUsers !== undefined) {
            association.users = await Promise.all(idUsers.map(idUser => this.service.getById(idUser)));
        }
        if (name !== undefined) association.name = name;
        return this.repository.save(association);
    }

    //PERMET DE SUPPRIMER UNE ASSOCIATION AVEC SON ID
    async delete(id: number): Promise<boolean> {
        await this.repository.delete(id);
        return true;
    }

    //PERMET DE RECUPERER LES MEMBRES D'UNE ASSOCIATION AVEC SON ID
    async getMembers(id: number): Promise<User[]> {
        const association = await this.getById(id);
        return association.users;
    }

}
