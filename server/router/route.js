const express = require("express");
const userControl = require("../controller/userControl");
const router = express.Router()

router.get("/getData", userControl.getData);
router.post("/create-quotes", userControl.createBook);
router.post("/update-like/:id", userControl.like);

module.exports = router;