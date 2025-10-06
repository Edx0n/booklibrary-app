import { useState } from 'react';
import useBookStore from './store/useBookStore';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>ðŸ“š Book Library Manager</h1>
        <p>Manage your personal book collection</p>
      </header>

      <div className="container">
        <SearchBar />

        <div className="actions">
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Add New Book
          </button>
        </div>

        {showForm && (
          <BookForm book={editingBook} onClose={handleCloseForm} />
        )}

        <BookList onEdit={handleEdit} />
      </div>
    </div>
  );
}

export default App;
