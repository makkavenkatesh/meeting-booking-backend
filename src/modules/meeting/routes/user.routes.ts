import express from "express";
import { User } from "../module/user.model";
import { createUser, getUsers } from "../index/user.controller";

const router = express.Router();

// Create User
router.post("/users", createUser);
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Get all users
router.get("/users", getUsers);
router.get("/", async (_req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// Get single user
router.get("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

export default router;
