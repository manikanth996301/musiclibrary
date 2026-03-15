const Role = require("../models/Role");
const RolePermission = require("../models/RolePermission");

async function createRole(name, description) {
  const role = new Role({
    name,
    description
  });

  return await role.save();
}

async function getRoles() {
  return await Role.find();
}

async function assignPermissionToRole(roleId, permissionId) {
  const rolePermission = new RolePermission({
    roleId,
    permissionId
  });

  return await rolePermission.save();
}

module.exports = {
  createRole,
  getRoles,
  assignPermissionToRole
};