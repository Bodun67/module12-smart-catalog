"use client";

import { useMemo, useState } from "react";
import ProductCard from "../src/components/ProductCard";
import { products } from "../src/data/products";
import type { ProductCategory } from "../src/types/product";

const categories = ["Усі товари", "Ноутбуки", "Смартфони", "Планшети", "Аудіо", "Аксесуари"] as const;

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("Усі товари");
  const [sortOrder, setSortOrder] = useState<"default" | "ascending" | "descending">("default");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("uk-UA");
    const filteredProducts = products.filter((product) => {
      const matchesName = product.name.toLocaleLowerCase("uk-UA").includes(normalizedQuery);
      const matchesCategory = category === "Усі товари" || product.category === (category as ProductCategory);
      return matchesName && matchesCategory;
    });

    if (sortOrder === "ascending") {
      return [...filteredProducts].sort((first, second) => first.price - second.price);
    }
    if (sortOrder === "descending") {
      return [...filteredProducts].sort((first, second) => second.price - first.price);
    }
    return filteredProducts;
  }, [query, category, sortOrder]);

  const hasActiveFilters = query.trim() !== "" || category !== "Усі товари" || sortOrder !== "default";

  function resetFilters() {
    setQuery("");
    setCategory("Усі товари");
    setSortOrder("default");
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Smart Catalog — головна">
          <span className="brand-symbol">S</span>
          <span>smart<span>catalog</span></span>
        </a>
        <span className="header-note"><i /> ВИБРАНА ТЕХНІКА · 2026</span>
        <nav className="header-nav" aria-label="Головна навігація">
          <a className="header-link" href="#catalog">Каталог <span>↘</span></a>
          <a className="header-link" href="/about">Про магазин <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span>01</span> РЕЧІ ДЛЯ ВАШИХ ІДЕЙ</p>
          <h1>Технології,<br /><em>що рухають.</em></h1>
          <p className="hero-description">Знаходь інструменти для роботи, навчання й натхнення у продуманому каталозі.</p>
          <a href="#catalog" className="hero-button">Дослідити каталог <span>↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-a" />
          <div className="hero-orbit orbit-b" />
          <div className="hero-device">◫</div>
          <div className="hero-sticker">CURATED<br />TECH / 12</div>
          <span className="hero-caption">ВИБІР ДЛЯ ЩОДЕННОГО ПРОГРЕСУ</span>
        </div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow"><span>02</span> SMART CATALOG</p>
            <h2>Знайди своє.</h2>
          </div>
          <p className="catalog-intro">Актуальні пристрої та аксесуари, зібрані в одному місці.</p>
        </div>

        <div className="catalog-controls">
          <label className="search-control">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Пошук товару..."
              aria-label="Пошук товару за назвою"
            />
            <kbd>⌘ K</kbd>
          </label>
          <div className="category-controls" aria-label="Фільтр за категорією">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "category-button selected" : "category-button"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="sort-control">
            <span>Сортування</span>
            <select
              className="sort-select"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value as typeof sortOrder)}
              aria-label="Сортувати товари за ціною"
            >
              <option value="default">Спочатку рекомендовані</option>
              <option value="ascending">Від дешевих до дорогих</option>
              <option value="descending">Від дорогих до дешевих</option>
            </select>
          </label>
          <button className="reset-button" type="button" onClick={resetFilters} disabled={!hasActiveFilters}>
            Скинути фільтри <span aria-hidden="true">↺</span>
          </button>
        </div>

        <p className="results-count">
          Знайдено <strong>{visibleProducts.length}</strong> з {products.length} товарів
        </p>
        <div className="product-grid">
          {visibleProducts.length > 0 ? visibleProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          )) : (
            <div className="no-results">
              <span aria-hidden="true">⌕</span>
              <h3>Товарів не знайдено</h3>
              <p>Спробуй іншу назву або вибери іншу категорію.</p>
            </div>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-symbol">S</span><span>smart<span>catalog</span></span></a>
        <a href="/about">Про магазин ↗</a>
        <span>Навчальний проєкт · Next.js + TypeScript</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
