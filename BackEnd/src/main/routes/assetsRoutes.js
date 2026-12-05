const express = require('express')
const create = require('../controller/createAssetController')

const router = express.Router();

router.post("/", create);

module.exports = router;