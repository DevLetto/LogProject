const connectToDataBase = require("../database/db")

async function createAsset(data){

    const db = await connectToDataBase()

    try {

        

        const query = "INSERT INTO produtos (nome, descricao, preco, idcategoria, status) VALUES (?, ?, ?, ?, ?) "

        const values = [data.nome, data.descricao, data.preco, data.idcategoria, data.status];

       const [result] =  await db.query(query, values)

        console.log("Asset created successfully")
        
        return result.id

    } catch (error) {
        console.error("Error Creating the asset: ", error.message)
        throw error;
    }finally{

        await db.end();
    }
}

module.exports = createAsset;
