export interface Book {
  id: number;
  name: string;
  author: string;
  price: number;
  coverColor: string;
}

export const books: Book[] = [
  { id: 1, name: 'The Great Gatsby',         author: 'F. Scott Fitzgerald', price: 12.99, coverColor: '#3b82d4' },
  { id: 2, name: 'To Kill a Mockingbird',     author: 'Harper Lee',          price: 10.49, coverColor: '#7c5cd8' },
  { id: 3, name: '1984',                      author: 'George Orwell',        price: 9.99,  coverColor: '#e05252' },
  { id: 4, name: 'Pride and Prejudice',       author: 'Jane Austen',          price: 8.99,  coverColor: '#2a9d6e' },
  { id: 5, name: 'The Catcher in the Rye',   author: 'J. D. Salinger',       price: 11.50, coverColor: '#e08c2a' },
  { id: 6, name: 'Brave New World',           author: 'Aldous Huxley',        price: 10.99, coverColor: '#c2416b' },
];
