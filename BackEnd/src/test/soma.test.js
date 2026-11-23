const soma = require('../main/service/soma')

describe('Função soma', () => {

    test('Deve somar dois numeros corretamente', () => {
        expect(soma(2,3)).toBe(5)
    })
})