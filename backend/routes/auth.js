import express from "express";
import {
  createUserController,
  loginUserController,
} from "../controllers/auth.controller.js";

export const router = express.Router();

router.post("/signup", createUserController);
router.post("/login", loginUserController);
