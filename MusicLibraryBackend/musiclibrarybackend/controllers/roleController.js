const roleService = require("../services/roleService");

async function createRole(req, res) {
  try {
    const { name, description } = req.body;

    const role = await roleService.createRole(name, description);

    res.status(201).json(role);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getRoles(req, res) {
  try {
    const roles = await roleService.getRoles();

    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function assignPermission(req, res) {
  try {
    const { roleId, permissionId } = req.body;

    const result = await roleService.assignPermissionToRole(roleId, permissionId);

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createRole,
  getRoles,
  assignPermission
};