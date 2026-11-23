const multiplica = require('../main/service/multiplica')

describe("Funcao multiplicacao", ()=> {
    
    test('Deve multiplicar dois numeros corretamente', () => {
        expect(multiplica(2,3)).toBe(6);
    })
})