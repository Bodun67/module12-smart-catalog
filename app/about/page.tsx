export default function AboutPage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Smart Catalog — головна">
          <span className="brand-symbol">S</span>
          <span>smart<span>catalog</span></span>
        </a>
        <span className="header-note"><i /> НАША ІДЕЯ</span>
        <nav className="header-nav" aria-label="Головна навігація">
          <a className="header-link" href="/">Каталог <span>↗</span></a>
          <a className="header-link" href="/about" aria-current="page">Про магазин</a>
        </nav>
      </header>

      <section className="about-page">
        <div className="about-hero">
          <p className="eyebrow"><span>03</span> ПРО SMART CATALOG</p>
          <h1>Менше шуму.<br /><em>Більше вдалих виборів.</em></h1>
          <p>Smart Catalog — навчальний магазин техніки, де легко знайти пристрій для навчання, роботи й відпочинку. Ми зібрали зрозумілий каталог із пошуком і корисними фільтрами.</p>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <span>01 / ПІДХІД</span>
            <h2>Добірка без зайвого</h2>
            <p>Категорії допомагають швидко перейти до потрібного типу техніки.</p>
          </article>
          <article className="about-card">
            <span>02 / ЗРУЧНІСТЬ</span>
            <h2>Пошук і порівняння</h2>
            <p>Шукай товар за назвою, фільтруй список і сортуй пропозиції за ціною.</p>
          </article>
          <article className="about-card">
            <span>03 / ПРОЄКТ</span>
            <h2>Створено для навчання</h2>
            <p>Цей проєкт демонструє Next.js, TypeScript та базові можливості каталогу.</p>
          </article>
        </div>
        <a className="about-back" href="/#catalog">← Повернутися до каталогу</a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="/"><span className="brand-symbol">S</span><span>smart<span>catalog</span></span></a>
        <span>Навчальний проєкт · Next.js + TypeScript</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
