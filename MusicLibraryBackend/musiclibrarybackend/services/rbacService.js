const mongoose = require("mongoose");
const UserRole = require("../models/UserRole");
const RolePermission = require("../models/RolePermission");
const Permission = require("../models/Permission");

async function getUserPermissions(userId) {


  const roles = await UserRole.find({ userId });

  const roleIds = roles.map(r => r.roleId.toString());

  const rolePermissions = await RolePermission.find({
    roleId: { $in: roleIds }
  });

  const permissionIds = rolePermissions.map(rp =>
    mongoose.Types.ObjectId.isValid(rp.permissionId)
      ? new mongoose.Types.ObjectId(rp.permissionId)
      : rp.permissionId
  );

  const permissions = await Permission.find({
    _id: { $in: permissionIds }
  });

  const permissionNames = permissions.map(p => p.name);

  console.log("USER PERMISSIONS:", permissionNames);

  return permissionNames;
}

async function hasPermission(userId, permissionName) {

  const permissions = await getUserPermissions(userId);

  return permissions.includes(permissionName);
}

module.exports = {
  getUserPermissions,
  hasPermission
};