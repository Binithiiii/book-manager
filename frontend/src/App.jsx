import { useState, useEffect } from 'react';
import BookForm from './BookForm';
import BookList from './BookList';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/books';

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => { fetchBooks(); }, []);

  const addBook = async (book) => {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchBooks();
  };

  return (
    <div style={{ maxWidth: 650, margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>📚 Book Manager</h1>
      <BookForm onAdd={addBook} />
      <BookList books={books} onDelete={deleteBook} />
    </div>
  );
}

export default App;
