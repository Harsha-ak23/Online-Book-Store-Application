import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { router as authRouter } from "./routes/auth.js";
import { router as userRouter } from "./routes/user.js";
import { router as bookRouter } from "./routes/book.js";
import { router as favouriteRouter } from "./routes/favouriteBook.js";
import { router as cartRouter } from "./routes/cart.js";

// configure env
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Json parser Middleware
app.use(express.json());
app.use(morgan("dev"));
// User Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/favourite", favouriteRouter);
app.use("/api/v1/cart", cartRouter);

app.get("/", (req, res) => {
  res.status(200).send("<h1>Hello Ashish Kasaudhan</h1>");
});

// Database connection
connectDB();
// Port is Listining
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
