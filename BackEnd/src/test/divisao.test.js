const divisao = require('../main/service/divisao')

describe("Funcao divisao", () => {
    test("Funcao deve dividir os numeros", () => {
        expect(divisao(10, 2)).toBe(5)
    }) 
})