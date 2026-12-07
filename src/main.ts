import { NestFactory } from '@nestjs/core';
import helmet from 'helmet'; //AJOUTE DES HEADERS HTTP DE SECURITE AUX REPONSES DU SERVEUR
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; //IMPORT DES CLASSES QUI SERVENT A GENERER LA DOC SWAGGER
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet()); //ACTIVE LES HEADERS DE SECURITE (MASQUE AUSSI LE X-POWERED-BY EXPRESS)

  //CONFIGURATION DES INFOS GENERALES QUI S'AFFICHENT EN HAUT DE LA PAGE SWAGGER
  const config = new DocumentBuilder()
    .setTitle('Gestion des Associations') //TITRE DU PROJET
    .setDescription('Descriptions des APIs de la gestion des associations') //COURTE DESCRIPTION DU PROJET
    .setVersion('1.0') //NUMERO DE VERSION DE L'API
    .build(); //ASSEMBLE LA CONFIGURATION PRECEDEMMENT DEFINIE

  //SCAN DE TOUTE L'APPLICATION ET GENERATION DU DOCUMENT OPENAPI (LE JSON QUI DECRIT TOUS LES ENDPOINTS)
  const document = SwaggerModule.createDocument(app, config);

  //PUBLIE L'INTERFACE SWAGGER A L'URL /api DONC http://localhost:3000/api (LE JSON BRUT EST DISPONIBLE A /api-json)
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
