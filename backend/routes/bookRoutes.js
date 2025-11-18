// backend/routes/bookRoutes.js
import express from "express";
import { addBook, getBooks, toggleFavorite } from "../controllers/bookController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addBook);
router.get("/", getBooks);
router.post("/:bookId/favorite", protect, toggleFavorite);

export default router;