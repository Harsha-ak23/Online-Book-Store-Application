import User from "../models/user.model.js";
export const addFavouriteBookController = async (req, res) => {
  try {
    const bookId = req.params.id;
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id);
    const isFavouriteBook = userData.favorites.includes(bookId);
    if (isFavouriteBook) {
      return res.status(400).json({
        success: false,
        message: "Book is Already added in Favorites",
      });
    }
    res
      .status(200)
      .json({ success: true, message: "Book added in Favourites" });
  } catch (error) {
    console.log("Server Error in Add Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const removeFavouriteBookController = async (req, res) => {
  try {
    const bookId = req.params.id;
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id);
    const isFavouriteBook = userData.favorites.includes(bookId);
    if (!isFavouriteBook) {
      return res.status(400).json({
        success: false,
        message: "Book is not found in Favorites",
      });
    }
    res.status(200).json({
      success: true,
      message: "Book removed from Favourites successfully",
    });
  } catch (error) {
    console.log("Server Error in Add Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getFavouriteBooksController = async (req, res) => {
  try {
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id).populate("favourites");
    const favouriteBooks = userData.favorites;
    res.status(200).json({
      success: true,
      message: "Getting all Favourite Books successfully",
      favouriteBooks,
    });
  } catch (error) {
    console.log("Server Error in Add Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
