
const rbacService = require("../services/rbacService");

function roleMiddleware(permission) {
  return async (req, res, next) => {
    try {

      const userId = req.user._id;

      console.log("USER ID:", userId);
      console.log("CHECKING PERMISSION:", permission);

      const allowed = await rbacService.hasPermission(userId, permission);

      console.log("PERMISSION RESULT:", allowed);

      if (!allowed) {
        return res.status(403).json({ message: "Access denied" });
      }

      next();

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
}

module.exports = roleMiddleware;