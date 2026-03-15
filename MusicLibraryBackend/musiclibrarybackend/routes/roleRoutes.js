const express = require("express");
const router = express.Router();

const roleController = require("../controllers/roleController");

router.post("/", roleController.createRole);
router.get("/", roleController.getRoles);
router.post("/assign-permission", roleController.assignPermission);

module.exports = router;