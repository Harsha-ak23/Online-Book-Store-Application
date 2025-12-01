import express from "express";
import userAuthMiddleware from "../middlewares/userAuthMiddleware.js";
import adminAuthMiddleware from "../middlewares/adminAuthMiddleware.js";
import {
  addBookController,
  deleteBookController,
  getAllBooksController,
  getBookByIdController,
  getRecentBookController,
  updateBookController,
} from "../controllers/book.controller.js";

export const router = express.Router();

router.post("/add", userAuthMiddleware, adminAuthMiddleware, addBookController);
router.delete(
  "/delete/:id",
  userAuthMiddleware,
  adminAuthMiddleware,
  deleteBookController
);
router.put(
  "/update/:id",
  userAuthMiddleware,
  adminAuthMiddleware,
  updateBookController
);

router.get("/getAll", userAuthMiddleware, getAllBooksController);
router.get("/getRecent", userAuthMiddleware, getRecentBookController);
router.get("/get/:id", userAuthMiddleware, getBookByIdController);
