import useBookStore from '../store/useBookStore';

function BookCard({ book, onEdit }) {
  const removeBook = useBookStore((state) => state.removeBook);

  const handleDelete = () => {
    if (window.confirm('Delete "' + book.title + '"?')) {
      removeBook(book.id);
    }
  };

  return (
    <div className="book-card">
      <div className="book-header">
        <h3>{book.title}</h3>
        <span className="book-category">{book.category}</span>
      </div>
      <p className="book-author">by {book.author}</p>
      <p className="book-year">Published: {book.year}</p>
      <p className="book-isbn">ISBN: {book.isbn}</p>
      <p className="book-description">{book.description}</p>
      <div className="book-actions">
        <button className="btn btn-secondary" onClick={() => onEdit(book)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;
