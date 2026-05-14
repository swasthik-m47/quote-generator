import { useState, useCallback } from "react";
import { quotes } from "../data/quotes";

export function useQuote() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [history, setHistory] = useState([quotes[0]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  const filteredQuotes =
    filterCategory === "All"
      ? quotes
      : quotes.filter((q) => q.category === filterCategory);

  const getRandomQuote = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    setTimeout(() => {
      let next;
      do {
        next = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
      } while (next.id === currentQuote.id && filteredQuotes.length > 1);

      const newHistory = history.slice(0, historyIndex + 1);
      setHistory([...newHistory, next]);
      setHistoryIndex(newHistory.length);
      setCurrentQuote(next);
      setIsAnimating(false);
    }, 350);
  }, [currentQuote, filteredQuotes, history, historyIndex, isAnimating]);

  const goBack = useCallback(() => {
    if (historyIndex > 0 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        const prev = history[historyIndex - 1];
        setHistoryIndex(historyIndex - 1);
        setCurrentQuote(prev);
        setIsAnimating(false);
      }, 350);
    }
  }, [history, historyIndex, isAnimating]);

  const goForward = useCallback(() => {
    if (historyIndex < history.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        const next = history[historyIndex + 1];
        setHistoryIndex(historyIndex + 1);
        setCurrentQuote(next);
        setIsAnimating(false);
      }, 350);
    }
  }, [history, historyIndex, isAnimating]);

  const toggleFavorite = useCallback((quote) => {
    setFavorites((prev) =>
      prev.find((q) => q.id === quote.id)
        ? prev.filter((q) => q.id !== quote.id)
        : [...prev, quote]
    );
  }, []);

  const isFavorite = favorites.some((q) => q.id === currentQuote.id);

  return {
    currentQuote,
    isAnimating,
    favorites,
    isFavorite,
    filterCategory,
    setFilterCategory,
    getRandomQuote,
    goBack,
    goForward,
    toggleFavorite,
    canGoBack: historyIndex > 0,
    canGoForward: historyIndex < history.length - 1,
  };
}
