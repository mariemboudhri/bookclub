import React, { useState, useEffect } from 'react';
import API from '../services/api';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', description: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await API.get('/books');
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/books', form);
      setForm({ title: '', author: '', description: '' });
      fetchBooks();
      setMessage('Livre ajout√© !');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Erreur');
    }
  };

  const toggleFavorite = async (bookId) => {
    try {
      await API.post(`/books/${bookId}/favorite`);
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2>Ajouter un livre</h2>
      {message && <p style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '40px' }}>
        <input
          placeholder="Titre"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0' }}
        />
        <input
          placeholder="Auteur"
          value={form.author}
          onChange={e => setForm({ ...form, author: e.target.value })}
          required
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0' }}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          style={{ display: 'block', width: '100%', padding: '10px', margin: '10px 0', height: '80px' }}
        />
        <button type="submit" style={{ padding: '12px 24px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
          Ajouter
        </button>
      </form>

      <h2>Liste des livres</h2>
      {books.length === 0 ? (
        <p>Aucun livre pour le moment.</p>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {books.map(book => {
            const isFavorite = book.favoritedBy.some(id => id.toString() === localStorage.getItem('userId'));
            return (
              <div key={book._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', background: '#f9f9f9' }}>
                <h3>{book.title}</h3>
                <p><strong>Auteur :</strong> {book.author}</p>
                {book.description && <p>{book.description}</p>}
                <p><small>Ajout√© par {book.addedBy?.firstName || 'Inconnu'}</small></p>
                <button
                  onClick={() => toggleFavorite(book._id)}
                  style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                  {isFavorite ? '‚ù§Ô∏è' : 'Ì¥ç'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Books;
