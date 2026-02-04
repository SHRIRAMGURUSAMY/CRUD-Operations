const express = require("express")
const router = express.Router()
const controller = require("../Controllers/commonController")


router.get("/dai", controller.getData)
router.post('/hi', controller.postData)
router.put("/update/:id", controller.updateData)

module.exports= router