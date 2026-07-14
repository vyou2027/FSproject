"use client";

import { useState } from "react";

const games = [
  { title: "Elden Ring", genre: "Action RPG", year: "2022", score: "10", accent: "gold", art: "Crumbling cathedrals & impossible skies" },
  { title: "Hades", genre: "Roguelike", year: "2020", score: "9.5", accent: "coral", art: "One more run into the underworld" },
  { title: "Baldur's Gate 3", genre: "RPG", year: "2023", score: "10", accent: "violet", art: "A world that says yes, and then surprises you" },
  { title: "Outer Wilds", genre: "Adventure", year: "2019", score: "10", accent: "teal", art: "Curiosity, orbit, and the end of everything" },
];

const filters = ["All", "RPG", "Action RPG", "Roguelike", "Adventure"];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleGames = activeFilter === "All" ? games : games.filter((game) => game.genre === activeFilter);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <button className="wordmark" onClick={() => scrollTo("top")} aria-label="Back to top">NORTH<span>STAR</span></button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("library")}>Library</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("journal")}>Journal</button>
        </div>
        <button className="nav-cta" onClick={() => scrollTo("library")}>Enter archive <span>↗</span></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "×" : "≡"}</button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow one" /><div className="hero-glow two" /><div className="constellation" />
        <div className="shell hero-inner">
          <p className="eyebrow"><i /> PLAYER ONE / PERSONAL ARCHIVE</p>
          <h1>Games are how<br />I <em>find</em> worlds.</h1>
          <p className="hero-copy">A living collection of the stories, systems, and strange little moments that stay with me long after the credits roll.</p>
          <div className="hero-actions">
            <button className="primary" onClick={() => scrollTo("library")}>Explore my library <span>↓</span></button>
            <button className="text-button" onClick={() => scrollTo("about")}>Why I play <span>→</span></button>
          </div>
          <div className="hero-foot"><span className="scroll-dot">↓</span><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>EST. 2011</span></div>
        </div>
        <div className="hero-orb" aria-hidden="true"><span>✦</span><div className="orb-ring" /><div className="orb-ring second" /></div>
      </section>

      <section className="library section shell" id="library">
        <div className="section-head"><div><p className="eyebrow"><i /> THE COLLECTION</p><h2>Recent obsessions.</h2></div><p>Games I&apos;m thinking about, replaying, or recommending without being asked.</p></div>
        <div className="filters" aria-label="Game genres">{filters.map((filter) => <button className={filter === activeFilter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>)}</div>
        <div className="game-grid">
          {visibleGames.map((game, index) => <article className={`game-card ${game.accent}`} key={game.title}>
            <div className="card-art"><div className="art-number">0{index + 1}</div><div className="art-shape" /><span>{game.art}</span></div>
            <div className="card-info"><div><p>{game.genre} <b>·</b> {game.year}</p><h3>{game.title}</h3></div><div className="score">{game.score}</div></div>
            <button className="card-link" onClick={() => alert(`${game.title} is in the Northstar archive.`)}>View field notes <span>↗</span></button>
          </article>)}
        </div>
      </section>

      <section className="about section" id="about"><div className="shell about-grid"><p className="side-label">02 / ABOUT THE PLAYER</p><div><p className="eyebrow"><i /> MY SAVE FILE</p><h2>I play for the feeling<br />of <em>being elsewhere.</em></h2></div><div className="about-copy"><p>Some people collect stamps. I collect places that don&apos;t exist: rain-soaked cities, alien oceans, forgotten kingdoms, and quiet rooms at the edge of the world.</p><p>I&apos;m drawn to games with a point of view — the ones that trust you to get lost a little before showing you the way home.</p><button className="text-button" onClick={() => scrollTo("journal")}>Read the journal <span>→</span></button></div></div></section>

      <section className="journal shell section" id="journal"><div className="journal-banner"><div><p className="eyebrow"><i /> FROM THE JOURNAL</p><h2>The best games<br />make room for you.</h2><button className="primary" onClick={() => alert("Journal entries coming soon.")}>Read latest note <span>↗</span></button></div><div className="quote-mark">“</div></div></section>

      <footer className="shell"><div className="wordmark">NORTH<span>STAR</span></div><p>Made for the games that changed everything.</p><div><a href="mailto:hello@northstar.games">Say hello ↗</a><span>© 2026</span></div></footer>
    </main>
  );
}
