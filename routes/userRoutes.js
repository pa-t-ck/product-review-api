const express = require("express");

const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} = require("../controllers/userController");

const router = express.Router();

// Create a user
router.post("/", createUser);

// Get all users
router.get("/", getUsers);

// Get one user
router.get("/:id", getUser);

// Update a user
router.patch("/:id", updateUser);

// Delete a user
router.delete("/:id", deleteUser);

module.exports = router;