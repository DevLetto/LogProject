// DESCRIBE -> Bloco de testes -- tests suites
// IT or TEST -> Declara um unico teste unitario  -- test cases
// EXPECT - Asserçaõ do resultado -- validar resultados

const createAssetController = require('../main/controller/createAssetController')
const createAsset = require('../main/service/createAsset')

jest.mock('../main/service/createAsset.js')

//recebe dois parametros, uma string e uma funçaõ de callback
describe("Create Asset Controller", () => {
    //tbm recebe uma string e uma func de callback 
    it("Should Create Asset successfully", async () => {
        const req = {
            body : {
              nome: "test",
              descricao: "description test",
              preco: 10,
              idcategoria: null,
              status: "ATIVO"
            }
        }

        const res = {
            //Mock
            status: jest.fn().mockReturnThis(),
            json: jest.fn()

        }

        createAsset.mockResolvedValue({
            id: 1,
            ...req.body
        })

        await createAssetController(req, res)

        expect(createAsset).toHaveBeenCalledWith(req.body)

        expect(res.status).toHaveBeenCalledWith(201)

        expect(res.json).toHaveBeenCalledWith({
            "message": "Asset created successfully"
        })
    })

    it("Shoud fail creating asset", async () => {

        const req = {
            body : {
              nome: "test",
              descricao: "description test",
              preco: 10,
              idcategoria: null,
              status: "ATIVO"
            }
        }

        const res = {
            //Mock
            status: jest.fn().mockReturnThis(),
            json: jest.fn()

        }

        createAsset.mockRejectedValue(new Error("Error in createAssetController"))

        await createAssetController(req, res)

        expect(createAsset).toHaveBeenCalledWith(req.body)
        
        expect(res.status).toHaveBeenCalledWith(500)

        expect(res.json).toHaveBeenCalledWith({
            "error":"Failed to create asset"
        })
    
    })
})