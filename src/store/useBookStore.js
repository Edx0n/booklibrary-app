import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useBookStore = create(
  persist(
    (set) => ({
      books: [
        {
          id: 1,
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          year: 1925,
          category: 'Classic',
          isbn: '978-0743273565',
          description: 'A classic American novel set in the Jazz Age'
        },
        {
          id: 2,
          title: '1984',
          author: 'George Orwell',
          year: 1949,
          category: 'Dystopian',
          isbn: '978-0451524935',
          description: 'A dystopian social science fiction novel'
        },
        {
          id: 3,
          title: 'To Kill a Mockingbird',
          author: 'Harper Lee',
          year: 1960,
          category: 'Classic',
          isbn: '978-0061120084',
          description: 'A novel about racial injustice in the American South'
        }
      ],
      searchTerm: '',
      selectedCategory: 'All',

      addBook: (book) =>
        set((state) => ({
          books: [...state.books, { ...book, id: Date.now() }]
        })),

      removeBook: (id) =>
        set((state) => ({
          books: state.books.filter((book) => book.id !== id)
        })),

      updateBook: (id, updatedBook) =>
        set((state) => ({
          books: state.books.map((book) =>
            book.id === id ? { ...book, ...updatedBook } : book
          )
        })),

      setSearchTerm: (term) => set({ searchTerm: term }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),

      getFilteredBooks: () => {
        const state = useBookStore.getState();
        return state.books.filter((book) => {
          const matchesSearch =
            book.title.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(state.searchTerm.toLowerCase());
          const matchesCategory =
            state.selectedCategory === 'All' || book.category === state.selectedCategory;
          return matchesSearch && matchesCategory;
        });
      }
    }),
    {
      name: 'book-library-storage'
    }
  )
);

export default useBookStore;
