const connectToDataBase = require("../database/db")

async function createAsset(data){
    try {

        const db = await connectToDataBase()

        const query = "INSERT INTO produtos (nome, descricao, preco, categoria, status) VALUES ? "

        const values = [data.nome, data.descricao, data.preco, data.categoria, data.status];

        await db.query(query, values)

        await db.end();

    } catch (error) {
        console.error("Error Creating the asset: ", error.message)
    }
}

module.exports = createAsset;
