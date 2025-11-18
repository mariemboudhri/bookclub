// backend/controllers/bookController.js
import Book from "../models/Book.js";
import User from "../models/User.js";

const createDefaultBook = async () => {
  if ((await Book.countDocuments()) === 0) {
    const admin = await User.findOne({ email: "admin@bookclub.com" });
    if (admin) {
      await Book.create({
        title: "Le Petit Prince",
        author: "Antoine de Saint-Exupéry",
        description: "Un conte poétique sur l'amitié et la vie.",
        addedBy: admin._id,
      });
      console.log("Livre par défaut ajouté");
    }
  }
};

export const addBook = async (req, res) => {
  await createDefaultBook();
  const { title, author, description } = req.body;
  const book = await Book.create({ title, author, description, addedBy: req.user.id });
  res.json(book);
};

export const getBooks = async (req, res) => {
  await createDefaultBook();
  const books = await Book.find().populate("addedBy", "firstName lastName");
  res.json(books);
};

export const toggleFavorite = async (req, res) => {
  const book = await Book.findById(req.params.bookId);
  if (!book) return res.status(404).json({ msg: "Livre introuvable" });

  const userId = req.user.id;
  const index = book.favoritedBy.indexOf(userId);
  if (index === -1) {
    book.favoritedBy.push(userId);
  } else {
    book.favoritedBy.splice(index, 1);
  }
  await book.save();
  res.json({ isFavorite: index === -1 });
};