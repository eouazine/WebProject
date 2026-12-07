import { ApiProperty } from '@nestjs/swagger';

//CLASSE QUI DESCRIT LES DONNEES D'ENTREE ATTENDUES POUR CREER OU MODIFIER UN USER (AFFICHEE DANS LA DOC SWAGGER)
export class UserInput {

    @ApiProperty({
        description: 'The firstname of the user', //DESCRIPTION DU CHAMP AFFICHEE DANS LA DOC
        example: 'John', //EXEMPLE PRE REMPLI QUAND ON CLIQUE SUR TRY IT OUT
        type: String,
    })
    public firstname: string;

    @ApiProperty({
        description: 'The lastname of the user',
        example: 'Doe',
        type: String,
    })
    public lastname: string;

    @ApiProperty({
        minimum: 18, //AGE MINIMUM INDIQUE DANS LA DOC
        default: 18,
        type: Number,
    })
    public age: number;

    @ApiProperty({
        description: 'The password of the user',
        example: 'password123',
        type: String,
    })
    public password: string;

}
