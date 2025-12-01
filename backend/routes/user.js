import express from "express";
import userAuthMiddleware from "../middlewares/userAuthMiddleware.js";
import {
  deleteUserController,
  getUserController,
  logOutController,
  updateUserController,
} from "../controllers/user.controller.js";

export const router = express.Router();

router.get("/getUser", userAuthMiddleware, getUserController);
router.post("/logout", userAuthMiddleware, logOutController);
router.put("/update", userAuthMiddleware, updateUserController);
router.delete("/delete", userAuthMiddleware, deleteUserController);
