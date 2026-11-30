import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private repository: Repository<User>
    ) {}

    //PERMET DE RECUPERER TOUS LES USERS DE LA BASE DE DONNEES
    getAll(): Promise<User[]> {
        return this.repository.find();
    }

    //PERMET DE RECUPERER UN USER AVEC SON ID
    getById(id: number): Promise<User> {
        return this.repository.findOneBy({ id: id });
    }

    //PERMET DE RAJOUTER UN USER DANS LA BASE DE DONNEES
    create(lastname: string, firstname: string, age: number): Promise<User> {
        const newUser = this.repository.create({ lastname: lastname, firstname: firstname, age: age });
        return this.repository.save(newUser);
    }

    //PERMET DE MODIFIER LE NOM, LE PRENOM ET/OU L'AGE D'UN USER
    async update(id: number, firstname: string, lastname: string, age: number): Promise<User> {
        const user = await this.getById(id);
        if (firstname !== undefined) user.firstname = firstname;
        if (lastname !== undefined) user.lastname = lastname;
        if (age !== undefined) user.age = age;
        return this.repository.save(user);
    }

    //PERMET DE SUPPRIMER UN USER AVEC SON ID
    async delete(id: number): Promise<boolean> {
        await this.repository.delete(id);
        return true;
    }

}
