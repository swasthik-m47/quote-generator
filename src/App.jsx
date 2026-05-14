import React, { useState, useCallback } from "react";
import { useQuote } from "./hooks/useQuote";
import { QuoteCard } from "./components/QuoteCard";
import { Controls } from "./components/Controls";
import { CategoryFilter } from "./components/CategoryFilter";
import { FavoritesList } from "./components/FavoritesList";
import { Toast } from "./components/Toast";
import styles from "./styles/App.module.css";

export default function App() {
  const {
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
    canGoBack,
    canGoForward,
  } = useQuote();

  const [toast, setToast] = useState(null);

  const handleShare = useCallback(() => {
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    navigator.clipboard.writeText(text).then(() => {
      setToast("Copied to clipboard!");
    });
  }, [currentQuote]);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Daily Wisdom</h1>
        <p className={styles.subtitle}>Random Quote Generator</p>
      </header>

      <CategoryFilter selected={filterCategory} onChange={setFilterCategory} />

      <QuoteCard quote={currentQuote} isAnimating={isAnimating} />

      <Controls
        onNew={getRandomQuote}
        onBack={goBack}
        onForward={goForward}
        onFavorite={() => toggleFavorite(currentQuote)}
        isFavorite={isFavorite}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onShare={handleShare}
      />

      <FavoritesList favorites={favorites} />

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
