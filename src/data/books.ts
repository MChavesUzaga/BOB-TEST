export interface Review {
  id: number;
  reviewer: string;
  rating: number; // 1–5
  comment: string;
}

export interface Book {
  id: number;
  name: string;
  author: string;
  price: number;
  coverColor: string;
  year: number;
  language: string;
  description: string;
  reviews: Review[];
}

export const books: Book[] = [
  {
    id: 1,
    name: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 12.99,
    coverColor: '#3b82d4',
    year: 1925,
    language: 'English',
    description:
      'Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and his obsession to reunite with his former lover, Daisy Buchanan.',
    reviews: [
      { id: 1, reviewer: 'Alice',   rating: 5, comment: 'A timeless classic. The prose is beautiful and the themes still resonate today.' },
      { id: 2, reviewer: 'Bob',     rating: 4, comment: 'Incredibly well written. Gatsby is one of fiction\'s most fascinating characters.' },
      { id: 3, reviewer: 'Carol',   rating: 3, comment: 'Interesting story but I found the characters hard to sympathise with.' },
    ],
  },
  {
    id: 2,
    name: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 10.49,
    coverColor: '#7c5cd8',
    year: 1960,
    language: 'English',
    description:
      'The story of young Scout Finch and her father, lawyer Atticus Finch, who defends a Black man falsely accused of a crime in the American South during the 1930s.',
    reviews: [
      { id: 1, reviewer: 'Diana',   rating: 5, comment: 'One of the most important novels ever written. Essential reading.' },
      { id: 2, reviewer: 'Evan',    rating: 5, comment: 'Atticus Finch is the moral hero every story needs.' },
      { id: 3, reviewer: 'Fiona',   rating: 4, comment: 'Deeply moving and thought-provoking.' },
    ],
  },
  {
    id: 3,
    name: '1984',
    author: 'George Orwell',
    price: 9.99,
    coverColor: '#e05252',
    year: 1949,
    language: 'English',
    description:
      'A dystopian novel set in a totalitarian society ruled by Big Brother, where independent thinking is a crime and history is rewritten to suit the Party\'s needs.',
    reviews: [
      { id: 1, reviewer: 'George',  rating: 5, comment: 'Chillingly prophetic. More relevant now than ever.' },
      { id: 2, reviewer: 'Hannah',  rating: 5, comment: 'Unsettling and brilliant. Winston Smith\'s story stays with you.' },
      { id: 3, reviewer: 'Ian',     rating: 4, comment: 'A masterpiece of speculative fiction, though the pacing is slow at times.' },
    ],
  },
  {
    id: 4,
    name: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 8.99,
    coverColor: '#2a9d6e',
    year: 1813,
    language: 'English',
    description:
      'Following the Bennet family and their five daughters, the novel explores themes of love, marriage, and social class through the witty and independent Elizabeth Bennet.',
    reviews: [
      { id: 1, reviewer: 'Julia',   rating: 5, comment: 'Austen\'s wit is unmatched. Elizabeth Bennet is a fantastic heroine.' },
      { id: 2, reviewer: 'Kevin',   rating: 4, comment: 'Charming and clever — a wonderful portrait of its era.' },
      { id: 3, reviewer: 'Laura',   rating: 5, comment: 'Read it every year. It never gets old.' },
    ],
  },
  {
    id: 5,
    name: 'The Catcher in the Rye',
    author: 'J. D. Salinger',
    price: 11.50,
    coverColor: '#e08c2a',
    year: 1951,
    language: 'English',
    description:
      'Narrated by the rebellious teenager Holden Caulfield, the novel follows his experiences in New York City after being expelled from prep school.',
    reviews: [
      { id: 1, reviewer: 'Mark',    rating: 4, comment: 'Holden\'s voice is unlike anything else in literature.' },
      { id: 2, reviewer: 'Nina',    rating: 3, comment: 'Divisive but undeniably important. I appreciated it more on a second read.' },
      { id: 3, reviewer: 'Oscar',   rating: 5, comment: 'Captures teenage alienation perfectly.' },
    ],
  },
  {
    id: 6,
    name: 'Brave New World',
    author: 'Aldous Huxley',
    price: 10.99,
    coverColor: '#c2416b',
    year: 1932,
    language: 'English',
    description:
      'A dystopian novel depicting a futuristic World State where citizens are environmentally engineered and socially conditioned into predetermined castes.',
    reviews: [
      { id: 1, reviewer: 'Paula',   rating: 5, comment: 'A haunting vision of the future that feels disturbingly close to reality.' },
      { id: 2, reviewer: 'Quinn',   rating: 4, comment: 'Provocative and thought-provoking from start to finish.' },
      { id: 3, reviewer: 'Rachel',  rating: 4, comment: 'Pairs brilliantly with 1984 — very different takes on dystopia.' },
    ],
  },
  {
    id: 7,
    name: 'Don Quixote',
    author: 'Miguel de Cervantes',
    price: 13.99,
    coverColor: '#4a90d9',
    year: 1605,
    language: 'Spanish',
    description:
      'Widely regarded as the first modern novel, it follows the adventures of Alonso Quijano, who reads so many chivalric romances that he decides to become a knight-errant.',
    reviews: [
      { id: 1, reviewer: 'Samuel',  rating: 5, comment: 'The first and arguably still the greatest novel ever written.' },
      { id: 2, reviewer: 'Tina',    rating: 4, comment: 'Funny, sad, and endlessly surprising. A monumental work.' },
      { id: 3, reviewer: 'Uma',     rating: 3, comment: 'Ambitious and significant, though the length can be daunting.' },
    ],
  },
  {
    id: 8,
    name: 'One Hundred Years of Solitude',
    author: 'Gabriel García Márquez',
    price: 12.49,
    coverColor: '#d97706',
    year: 1967,
    language: 'Spanish',
    description:
      'The multi-generational story of the Buendía family in the fictional town of Macondo, blending magical realism with the history of Latin America.',
    reviews: [
      { id: 1, reviewer: 'Victor',  rating: 5, comment: 'Magical realism at its finest. An absolute masterpiece.' },
      { id: 2, reviewer: 'Wendy',   rating: 5, comment: 'There is simply nothing else like this book.' },
      { id: 3, reviewer: 'Xavier',  rating: 4, comment: 'Dense but rewarding — every page reveals something new.' },
    ],
  },
  {
    id: 9,
    name: 'The Stranger',
    author: 'Albert Camus',
    price: 9.49,
    coverColor: '#6366f1',
    year: 1942,
    language: 'French',
    description:
      'A landmark of existentialist literature, following Meursault, an emotionally detached French Algerian who commits a murder and faces the absurdity of the justice system.',
    reviews: [
      { id: 1, reviewer: 'Yara',    rating: 5, comment: 'Brief, precise, and devastating. Camus is a genius.' },
      { id: 2, reviewer: 'Zoe',     rating: 4, comment: 'Meursault is one of literature\'s most unsettling protagonists.' },
      { id: 3, reviewer: 'Aaron',   rating: 4, comment: 'An essential existentialist text. Read it in one sitting.' },
    ],
  },
  {
    id: 10,
    name: 'Les Misérables',
    author: 'Victor Hugo',
    price: 14.99,
    coverColor: '#059669',
    year: 1862,
    language: 'French',
    description:
      'An epic novel set in 19th-century France, following ex-convict Jean Valjean as he seeks redemption while being relentlessly pursued by Inspector Javert.',
    reviews: [
      { id: 1, reviewer: 'Beth',    rating: 5, comment: 'Epic in every sense of the word. Hugo\'s compassion for the poor is deeply moving.' },
      { id: 2, reviewer: 'Carlos',  rating: 5, comment: 'One of the greatest novels in any language.' },
      { id: 3, reviewer: 'Diana',   rating: 4, comment: 'The digressions slow it down, but the story itself is magnificent.' },
    ],
  },
];
