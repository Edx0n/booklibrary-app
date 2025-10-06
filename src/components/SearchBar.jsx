import useBookStore from '../store/useBookStore';

function SearchBar() {
  const searchTerm = useBookStore((state) => state.searchTerm);
  const selectedCategory = useBookStore((state) => state.selectedCategory);
  const setSearchTerm = useBookStore((state) => state.setSearchTerm);
  const setSelectedCategory = useBookStore((state) => state.setSelectedCategory);
  const books = useBookStore((state) => state.books);

  const categories = ['All', ...new Set(books.map((book) => book.category))];

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="category-select"
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
