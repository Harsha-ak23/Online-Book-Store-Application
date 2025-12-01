import Book from "../models/book.model.js";

export const addBookController = async (req, res) => {
  try {
    const { url, title, author, description, price, language } = req.body;
    if (!url || !title || !author || !description || !price || !language) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }
    const newBook = new Book({
      url,
      title,
      author,
      description,
      price,
      language,
    });
    await newBook.save();
    res
      .status(201)
      .json({ success: true, message: "New Book Added successfully", newBook });
  } catch (error) {
    console.log("Server Error in Add Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const updateBookController = async (req, res) => {
  try {
    const bookId = req.params.id;
    if (!bookId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a book Id" });
    }
    const { url, title, author, description, price, language } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      bookId,
      { url, title, author, description, price, language },
      { new: true, runValidators: true }
    );
    if (!updatedBook) {
      return res
        .status(404)
        .json({ success: false, message: "Book Not found" });
    }
    res.status(200).json({
      success: true,
      message: "Book Updated successfully",
      updatedBook,
    });
  } catch (error) {
    console.log("Server Error in Update Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const deleteBookController = async (req, res) => {
  try {
    const bookId = req.params.id;
    if (!bookId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a book Id" });
    }
    const deleted = await Book.findByIdAndDelete(bookId);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, success: "Book Not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Book Deleted Successfully" });
  } catch (error) {
    console.log("Server Error in Delete Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getAllBooksController = async (req, res) => {
  try {
    const books = await Book.find({}).sort({ createdAt: -1 });
    res
      .status(200)
      .json({ success: true, message: "Successfully find all books", books });
  } catch (error) {
    console.log("Server Error in Get All Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getRecentBookController = async (req, res) => {
  try {
    const recentBooks = await Book.find({}).sort({ createdAt: -1 }).limit(4);
    res.status(200).json({
      success: true,
      message: "Recent Books find successfully",
      recentBooks,
    });
  } catch (error) {
    console.log("Server Error in Get Recent Book API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getBookByIdController = async (req, res) => {
  try {
    const bookId = req.params.id;
    if (!bookId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a Book Id" });
    }
    const book = await Book.findById(bookId);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Get Book Successfully", book });
  } catch (error) {
    console.log("Server Error in Get Book By Id API : ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
