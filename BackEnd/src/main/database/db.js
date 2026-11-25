const mysql = require('mysql2/promise');


async function connectToDataBase(){
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME

    });

    console.log("Succed connection with mysql")
    return connection;
}

connectToDataBase().catch((err) => {
    console.error("Error connecting to mysql: ", err.message)
})


module.exports = connectToDataBase;