const permissionService = require("../services/permissionService");

async function createPermission(req, res) {
  try {
    const { name, description } = req.body;

    const permission = await permissionService.createPermission(name, description);

    res.status(201).json(permission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getPermissions(req, res) {
  try {
    const permissions = await permissionService.getPermissions();

    res.json(permissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createPermission,
  getPermissions
};