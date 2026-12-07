import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Association } from './association.entity';
import { AssociationsController } from './associations.controller';
import { AssociationsService } from './associations.service';
import { UsersService } from '../users/users.service';

//FAUX REPOSITORY QUI SIMULE LA BASE DE DONNEES POUR TESTER LE CONTROLEUR TOUT SEUL
export type MockType<T> = {
  [P in keyof T]?: jest.Mock<{}>;
};

export const repositoryMockFactory: () => MockType<Repository<any>> = jest.fn(() => ({
  findOne: jest.fn(entity => entity),
}));

describe('AssociationsController', () => {
  let controller: AssociationsController;
  let service: AssociationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssociationsController],
      providers: [
        AssociationsService,
        UsersService,
        { provide: getRepositoryToken(Association), useFactory: repositoryMockFactory },
        { provide: getRepositoryToken(User), useFactory: repositoryMockFactory }
      ]
    }).compile();

    service = module.get<AssociationsService>(AssociationsService);
    controller = module.get<AssociationsController>(AssociationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getAll', () => {
    it('should return an array of associations', async () => {
      const expected = Promise.all([{
          id: 0,
          users: [],
          name: 'Assoc1'
      }]);
      jest.spyOn(service, 'getAll').mockImplementation(() => expected);
      expect(await controller.getAll()).toBe(await expected);
    });
  });

  describe('getById', () => {
    it('should return a single association, with the provided id', async () => {
      const expected = {
        id: 0,
        users: [],
        name: 'Assoc1'
      };
      jest.spyOn(service, 'getById').mockImplementation(id => {
        return Promise.resolve(expected);
      });
      expect(await controller.getById({ id: 0 })).toBe(expected);
    });
  });
});
