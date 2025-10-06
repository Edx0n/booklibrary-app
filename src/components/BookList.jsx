import useBookStore from '../store/useBookStore';
import BookCard from './BookCard';

function BookList({ onEdit }) {
  const books = useBookStore((state) => state.books);
  const searchTerm = useBookStore((state) => state.searchTerm);
  const selectedCategory = useBookStore((state) => state.selectedCategory);

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (filteredBooks.length === 0) {
    return (
      <div className="empty-state">
        <p>ðŸ“š No books found. Add your first book!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      {filteredBooks.map((book) => (
        <BookCard key={book.id} book={book} onEdit={onEdit} />
      ))}
    </div>
  );
}

export default BookList;
