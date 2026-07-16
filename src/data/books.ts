export interface Book {
  id: number;
  name: string;
  author: string;
  price: number;
  coverColor: string;
  year: number;
  language: string;
}

export const books: Book[] = [
  { id: 1, name: 'The Great Gatsby',       author: 'F. Scott Fitzgerald', price: 12.99, coverColor: '#3b82d4', year: 1925, language: 'English' },
  { id: 2, name: 'To Kill a Mockingbird',   author: 'Harper Lee',          price: 10.49, coverColor: '#7c5cd8', year: 1960, language: 'English' },
  { id: 3, name: '1984',                    author: 'George Orwell',        price:  9.99, coverColor: '#e05252', year: 1949, language: 'English' },
  { id: 4, name: 'Pride and Prejudice',     author: 'Jane Austen',          price:  8.99, coverColor: '#2a9d6e', year: 1813, language: 'English' },
  { id: 5, name: 'The Catcher in the Rye', author: 'J. D. Salinger',       price: 11.50, coverColor: '#e08c2a', year: 1951, language: 'English' },
  { id: 6, name: 'Brave New World',         author: 'Aldous Huxley',        price: 10.99, coverColor: '#c2416b', year: 1932, language: 'English' },
  { id: 7, name: 'Don Quixote',             author: 'Miguel de Cervantes',  price: 13.99, coverColor: '#4a90d9', year: 1605, language: 'Spanish' },
  { id: 8, name: 'One Hundred Years of Solitude', author: 'Gabriel García Márquez', price: 12.49, coverColor: '#d97706', year: 1967, language: 'Spanish' },
  { id: 9, name: 'The Stranger',            author: 'Albert Camus',         price:  9.49, coverColor: '#6366f1', year: 1942, language: 'French'  },
  { id: 10, name: 'Les Misérables',         author: 'Victor Hugo',          price: 14.99, coverColor: '#059669', year: 1862, language: 'French'  },
];
