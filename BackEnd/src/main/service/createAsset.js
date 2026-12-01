const db = require("/database/db.js")

async function createAsset(data){
    try {
        const query = "INSERT INTO produtos (nome, descricao, preco, categoria, status) VALUES ? "

        const values = [data.nome, data.descricao, data.preco, data.categoria, data.status];

        await db.query(query, values)

    } catch (error) {
        console.error("Error Creating the asset: ", error.message)
    }
}

module.exports = createAsset;
