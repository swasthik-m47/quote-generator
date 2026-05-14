export const quotes = [
  {
    id: 1,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Work",
  },
  {
    id: 2,
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
    category: "Courage",
  },
  {
    id: 3,
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "Persistence",
  },
  {
    id: 4,
    text: "Life is what happens to you while you're busy making other plans.",
    author: "John Lennon",
    category: "Life",
  },
  {
    id: 5,
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "Dreams",
  },
  {
    id: 6,
    text: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein",
    category: "Success",
  },
  {
    id: 7,
    text: "Two roads diverged in a wood, and I took the one less traveled by.",
    author: "Robert Frost",
    category: "Courage",
  },
  {
    id: 8,
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
    category: "Courage",
  },
  {
    id: 9,
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
    category: "Mindset",
  },
  {
    id: 10,
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    category: "Action",
  },
  {
    id: 11,
    text: "An unexamined life is not worth living.",
    author: "Socrates",
    category: "Philosophy",
  },
  {
    id: 12,
    text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
    author: "Mother Teresa",
    category: "Love",
  },
  {
    id: 13,
    text: "When you reach the end of your rope, tie a knot in it and hang on.",
    author: "Franklin D. Roosevelt",
    category: "Persistence",
  },
  {
    id: 14,
    text: "Always remember that you are absolutely unique. Just like everyone else.",
    author: "Margaret Mead",
    category: "Life",
  },
  {
    id: 15,
    text: "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    author: "Ralph Waldo Emerson",
    category: "Courage",
  },
  {
    id: 16,
    text: "You will face many defeats in life, but never let yourself be defeated.",
    author: "Maya Angelou",
    category: "Resilience",
  },
  {
    id: 17,
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
    category: "Resilience",
  },
  {
    id: 18,
    text: "In the end, it's not the years in your life that count. It's the life in your years.",
    author: "Abraham Lincoln",
    category: "Life",
  },
  {
    id: 19,
    text: "Never let the fear of striking out keep you from playing the game.",
    author: "Babe Ruth",
    category: "Courage",
  },
  {
    id: 20,
    text: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller",
    category: "Life",
  },
];

export const categories = [...new Set(quotes.map((q) => q.category))];
