const dotenv = require('dotenv');
dotenv.config();


const db = require('./database/db')
const cors = require('cors');
const express = require('express');
const app = express();
const port = 8080;


const routes = require('../main/routes/assetsRoutes');

app.use(express.json());

app.use(cors());

app.listen(port, () => console.log(`Server is runnig on ${port}`));

app.use("/assets", routes)