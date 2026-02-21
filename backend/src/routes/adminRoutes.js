const router = require("express").Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
    getUsers,
    getAllTasks,
    deleteUser,
    promoteUser,
} = require("../controllers/adminController");

router.use(protect, adminOnly);

router.get("/users", getUsers);
router.get("/tasks", getAllTasks);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/promote", promoteUser);

module.exports = router;
