import { ApiProperty } from '@nestjs/swagger';

//CLASSE QUI DESCRIT LES DONNEES D'ENTREE ATTENDUES POUR CREER OU MODIFIER UNE ASSOCIATION (AFFICHEE DANS LA DOC SWAGGER)
export class AssociationInput {

    @ApiProperty({
        description: 'The ids of the users members of the association',
        example: [1, 2],
        type: Array,
    })
    public idUsers: number[];

    @ApiProperty({
        description: 'The name of the association',
        example: 'Assoc1',
        type: String,
    })
    public name: string;

}
