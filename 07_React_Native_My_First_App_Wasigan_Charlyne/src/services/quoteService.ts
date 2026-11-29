export interface Quote {
  id: string;
  text: string;
  author: string;
  category: string;
}

const QUOTES: Quote[] = [
  {
    id: "1",
    text: "Simplicity is about subtracting the obvious and adding the meaningful.",
    author: "John Maeda",
    category: "Design",
  },
  {
    id: "2",
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    category: "Programming",
  },
  {
    id: "3",
    text: "Small daily improvements over time lead to stunning results.",
    author: "Robin Sharma",
    category: "Growth",
  },
  {
    id: "4",
    text: "Consistency beats intensity when building lasting habits.",
    author: "Unknown",
    category: "Mindset",
  },
  {
    id: "5",
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    category: "Innovation",
  },
];

export const quoteService = {
  getQuoteOfTheDay(): Quote {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    return QUOTES[dayOfYear % QUOTES.length];
  },

  getRandomQuote(excludeId?: string): Quote {
    const pool = excludeId
      ? QUOTES.filter((q) => q.id !== excludeId)
      : QUOTES;
    const index = Math.floor(Math.random() * pool.length);
    return pool[index] ?? QUOTES[0];
  },

  getAllQuotes(): Quote[] {
    return QUOTES;
  },
};