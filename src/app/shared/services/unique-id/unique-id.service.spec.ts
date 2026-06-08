/* // Estrutura sagrada para teste, independente do teste
describe('UniqueIdService', () => {
  //Aqui existirão todos os testes

  it('Primeira condição que queremos testar', () => {
    //Logica do teste a ser executado
  });

  it('Segunda condição que queremos testar', () => {
    //Logica do teste a ser executado
  });
}); */

import { UniqueIdService } from './unique-id.service';

// Estrutura sagrada para teste, independente do teste
describe(UniqueIdService.name, () => {
  //Aqui existirão todos os testes

  // Esta instância é global, sendo compartilhada por todos os testes. Isso não deve ser feito pois pode vazar valores para outros teste. Os testes são executados de forma aleatória
  //const service = new UniqueIdService();

  let service: UniqueIdService = null;

  // Antes de cada teste, realizar esta ação
  beforeEach(() => {
    // Cada teste terá sua instância do serviço
    service = new UniqueIdService();
  });

  // Cada it deve ser atômico, sem nenhuma influência dos demais testes existentes
  it(`#${UniqueIdService.prototype.generateUniqueIdWithPrefix.name} should generate id when called with prefix`, () => {
    const id = service.generateUniqueIdWithPrefix('app');

    // Fazer os testes da forma mais precisa possível para evitar falsos-positivos
    //expect(id).toContain('-app') Este caso apresenta um falso positivo pois não considera que app- deva estar no início da string
    expect(id.startsWith('app-')).toBeTrue();

    /* expect(true).toBeTrue(); // Compara um literal (const x = true). Não aceita valores primitivos instanciados
    expect(true).toBe(true); // Compara o valor com um tipo literal. expect(new Boolean(true)).toBe(new Boolean(true)) não passa pois são duas instâncias diferentes
    expect(true).toBeTruthy(); // Comparação genérica */
  });

  it(`#${UniqueIdService.prototype.generateUniqueIdWithPrefix.name} should not generate duplicate ID's when calle multiple times`, () => {
    //Como vamos testar a duplicidade, devemos ter a elegancia de manter o código curto e não ter de criar muitos id para realizar o teste
    /* const firstId = service.generateUniqueIdWithPrefix('app');

    const secondId = service.generateUniqueIdWithPrefix('app');

    expect(firstId).not.toBe(secondId); */

    //Um set não aceita valores duplicados
    const ids = new Set();

    for (let i = 0; i < 50; i++) {
      ids.add(service.generateUniqueIdWithPrefix('app'));
    }

    expect(ids.size).toBe(50);
  });

  it(`#${UniqueIdService.prototype.getNumberOfGeneratedUniqueIds.name} should return the number of the generated id when called`, () => {
    service.generateUniqueIdWithPrefix('app');
    service.generateUniqueIdWithPrefix('app');

    const counter = service.getNumberOfGeneratedUniqueIds();

    expect(counter).toBe(2);
  });

  it(`#${UniqueIdService.prototype.generateUniqueIdWithPrefix.name} should throw error when called with empty prefix`, () => {
    const emptyValues = [null, undefined, ''];

    // Quando se chama o método, e queremos ver se ele lança uma exceção, o método deve ser chamado dentro de uma função
    emptyValues.forEach((emptyValue) =>
      expect(() => service.generateUniqueIdWithPrefix(emptyValue))
        .withContext(`Empty value ${emptyValue}`) // Ajuda a identificar qual valor que deu erro em casos onde existem muitas condições a serem avaliadas
        .toThrow()
    );
  });
});
