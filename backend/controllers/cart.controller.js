import User from "../models/user.model.js";
export const addCartController = async (req, res) => {
  try {
    const bookId = req.params.id;
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id);
    const isCartBook = userData.cart.includes(bookId);
    if (isCartBook) {
      return res
        .status(200)
        .json({ success: false, message: "Book already Added into cart" });
    }
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $push: { cart: bookId } },
      { new: true, runValidators: true }
    ).reverse();
    res
      .status(200)
      .json({ success: true, message: "Book added into Cart", updatedUser });
  } catch (error) {
    console.log("Server Error in Add Cart API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const removeCartController = async (req, res) => {
  try {
    const bookId = req.params.id;
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id);
    const isCartBook = userData.cart.includes(bookId);
    if (!isCartBook) {
      return res.status(404).json({
        success: false,
        message: "Book is not found in Cart",
      });
    }
    await User.findByIdAndUpdate(
      id,
      { $pull: { cart: bookId } },
      { new: true, runValidators: true }
    );
    res.status(200).json({
      success: true,
      message: "Book removed from Cart successfully",
    });
  } catch (error) {
    console.log("Server Error in Add Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getCartController = async (req, res) => {
  try {
    const id = req.user.authClaims[0].id;
    const userData = await User.findById(id).populate("cart");
    const cartBooks = userData.cart.reverse();
    res.status(200).json({
      success: true,
      message: "Getting all Favourite Books successfully",
      cartBooks,
    });
  } catch (error) {
    console.log("Server Error in Get Cart Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
