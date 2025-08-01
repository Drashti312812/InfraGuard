const express = require("express");
const router = express.Router();
const { getCostData } = require("../controllers/cost.controller");

router.get("/cost", getCostData);

module.exports = router;