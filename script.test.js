const { fireEvent, screen } = require('@testing-library/dom');
require('@testing-library/jest-dom'); // for matchers

describe('Testando o CRUD de usuários', () => {
  test('Exemplo inicial para garantir que o ambiente funciona', () => {
    expect(1 + 1).toBe(2);
  });
});