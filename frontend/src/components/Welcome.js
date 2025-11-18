// frontend/src/components/Welcome.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Welcome.css";

function Welcome() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showFavorites, setShowFavorites] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: "", author: "", description: "" });
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login");
    fetchBooks();
  }, [token, navigate]);

  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/books", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setBooks(data);
      } else {
        console.error("Failed to fetch books");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const addBook = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newBook)
      });
      setNewBook({ title: "", author: "", description: "" });
      setShowAddModal(false);
      fetchBooks();
    } catch (err) {
      alert("Failed to add book");
    }
  };

  const toggleFavorite = async (e, bookId) => {
    e.stopPropagation();
    try {
      await fetch(`http://localhost:5000/api/books/${bookId}/favorite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      fetchBooks();
    } catch (err) {
      alert("Failed to update favorite");
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
                         book.author.toLowerCase().includes(search.toLowerCase());
    if (filter === "my") return matchesSearch && book.addedBy?._id === userId;
    if (filter === "favorites") return matchesSearch && book.favoritedBy.includes(userId);
    return matchesSearch;
  });

  const favorites = books.filter(b => b.favoritedBy.includes(userId));

  return (
    <div className="welcome-master">

      {/* === HEADER === */}
      <header className="welcome-header">
        <h1 className="title-glow">MY BOOKS</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search for a book..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
          />
          <div className="tabs">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
              All
            </button>
            <button className={filter === "my" ? "active" : ""} onClick={() => setFilter("my")}>
              My Adds
            </button>
            <button className={filter === "favorites" ? "active" : ""} onClick={() => setFilter("favorites")}>
              Favorites
            </button>
          </div>
        </div>
      </header>

      {/* === BOUTONS EN BAS === */}
      <div className="bottom-actions">
        <button className="add-rect-btn" onClick={() => setShowAddModal(true)}>
          Add Book
        </button>

        <button
          className={`favorites-rect-btn ${showFavorites ? "active" : ""}`}
          onClick={() => setShowFavorites(!showFavorites)}
        >
          Favorites List ({favorites.length})
        </button>
      </div>

      {/* === MODAL AJOUT === */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <form className="add-modal" onClick={(e) => e.stopPropagation()} onSubmit={addBook}>
            <h2>Add a New Book</h2>
            <input
              placeholder="Title"
              value={newBook.title}
              onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
              required
            />
            <input
              placeholder="Author"
              value={newBook.author}
              onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
              required
            />
            <textarea
              placeholder="Description (optional)"
              value={newBook.description}
              onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
            />
            <div className="modal-actions">
              <button type="submit" className="btn-add">Add</button>
              <button type="button" onClick={() => setShowAddModal(false)} className="btn-cancel">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* === SIDEBAR FAVORIS === */}
      <div className={`favorites-sidebar ${showFavorites ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Favorites</h3>
          <button onClick={() => setShowFavorites(false)} className="close-sidebar">×</button>
        </div>
        <div className="favorites-list">
          {favorites.length === 0 ? (
            <p className="no-fav">No favorites yet</p>
          ) : (
            favorites.map(book => (
              <div key={book._id} className="fav-item">
                <div className="mini-cover"></div>
                <div>
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* === GRILLE DE LIVRES === */}
      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <div className="empty-state">
            <p>No books found</p>
          </div>
        ) : (
          filteredBooks.map(book => (
            <div key={book._id} className="book-card">
              <div className="book-frame">
                <h3>{book.title}</h3>
                <p className="author">by {book.author}</p>
                <p className="desc">{book.description || "No description"}</p>
                {/* Ligne corrigée : addedBy?.firstName */}
                <p className="added">
                  Added by <span>{book.addedBy?.firstName || "Unknown User"}</span>
                </p>
              </div>

              <button
                onClick={(e) => toggleFavorite(e, book._id)}
                className={`heart-btn ${book.favoritedBy.includes(userId) ? "loved" : ""}`}
              >
                {book.favoritedBy.includes(userId) ? "Filled Heart" : "Favorite"}
              </button>

              <div className="fav-count">
                {book.favoritedBy.length} favorite{book.favoritedBy.length !== 1 ? 's' : ''}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Welcome;