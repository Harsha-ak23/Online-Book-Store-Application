import express from "express";
import userAuthMiddleware from "../middlewares/userAuthMiddleware.js";
import {
  addCartController,
  getCartController,
  removeCartController,
} from "../controllers/cart.controller.js";

export const router = express.Router();

router.put("/add/:id", userAuthMiddleware, addCartController);
router.put("/remove/:id", userAuthMiddleware, removeCartController);
router.get("/getAll", userAuthMiddleware, getCartController);
