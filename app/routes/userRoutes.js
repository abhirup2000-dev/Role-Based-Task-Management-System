const express = require("express");
const userController = require("../controller/userController");
const { protect } = require("../middleware/authMiddleware");
const { restrictTo } = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect); // All user routes require authentication

router.get("/", restrictTo("SuperAdmin", "Admin"), userController.getAllUsers);
router.patch("/:id/role", restrictTo("SuperAdmin"), userController.updateRole);
router.patch(
  "/:id/status",
  restrictTo("SuperAdmin", "Admin"),
  userController.updateStatus,
);

module.exports = router;
