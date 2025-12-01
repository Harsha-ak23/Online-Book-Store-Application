import express from "express";
import userAuthMiddleware from "../middlewares/userAuthMiddleware.js";
import {
  addFavouriteBookController,
  getFavouriteBooksController,
  removeFavouriteBookController,
} from "../controllers/favouriteBook.controller.js";

export const router = express.Router();

router.put("/add/:id", userAuthMiddleware, addFavouriteBookController);
router.put("/remove/:id", userAuthMiddleware, removeFavouriteBookController);
router.get(
  "/getFavouriteBooks",
  userAuthMiddleware,
  getFavouriteBooksController
);
