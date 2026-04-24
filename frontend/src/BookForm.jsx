import { useState } from 'react';

export default function BookForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', author: '', genre: '', pages: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.author) return alert('Title and Author are required!');
    onAdd(form);
    setForm({ title: '', author: '', genre: '', pages: '' });
  };

  const inputStyle = {
    width: '100%', padding: 10, marginBottom: 10,
    borderRadius: 6, border: '1px solid #ddd',
    fontSize: 14, boxSizing: 'border-box'
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#f0f4ff', padding: 20, borderRadius: 10, marginBottom: 30 }}>
      <h3 style={{ margin: '0 0 14px' }}>Add New Book</h3>
      <input style={inputStyle} placeholder="Title *" value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })} />
      <input style={inputStyle} placeholder="Author *" value={form.author}
        onChange={e => setForm({ ...form, author: e.target.value })} />
      <input style={inputStyle} placeholder="Genre (e.g. Fiction)" value={form.genre}
        onChange={e => setForm({ ...form, genre: e.target.value })} />
      <input style={inputStyle} type="number" placeholder="Number of Pages" value={form.pages}
        onChange={e => setForm({ ...form, pages: e.target.value })} />
      <button type="submit" style={{
        width: '100%', padding: 12, background: '#6366f1',
        color: '#fff', border: 'none', borderRadius: 6,
        fontSize: 15, cursor: 'pointer', fontWeight: 600
      }}>
        Add Book
      </button>
    </form>
  );
}
