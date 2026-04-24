export default function BookList({ books, onDelete }) {
  if (!books.length) return <p style={{ color: '#999' }}>No books yet. Add one above!</p>;

  return (
    <div>
      {books.map(book => (
        <div key={book._id} style={{
          border: '1px solid #e5e7eb', borderRadius: 8,
          padding: 16, marginBottom: 12,
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'
        }}>
          <div>
            <strong style={{ fontSize: 16 }}>{book.title}</strong>
            <p style={{ margin: '4px 0', color: '#555' }}>✍️ {book.author}</p>
            <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
              📖 Genre: {book.genre || 'N/A'} &nbsp;|&nbsp; 📄 Pages: {book.pages || 'N/A'}
            </div>
          </div>
          <button onClick={() => onDelete(book._id)} style={{
            background: '#fee2e2', color: '#dc2626',
            border: 'none', borderRadius: 6,
            padding: '6px 14px', cursor: 'pointer', fontWeight: 600
          }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
