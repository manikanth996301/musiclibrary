const Permission = require("../models/Permission");

async function createPermission(name, description) {
  const permission = new Permission({
    name,
    description
  });

  return await permission.save();
}

async function getPermissions() {
  return await Permission.find();
}

module.exports = {
  createPermission,
  getPermissions
};