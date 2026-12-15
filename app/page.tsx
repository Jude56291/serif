import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Feather,
  Heart,
  PenLine,
  Sparkles,
} from "lucide-react";

const stories = [
  {
    category: "CREATIVE LIVING",
    title: "The beauty of making things just for you",
    author: "Mara Ellis",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    className: "story-card--writing",
  },
  {
    category: "SLOW THOUGHTS",
    title: "A small guide to paying better attention",
    author: "Theo Park",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85",
    className: "story-card--forest",
  },
  {
    category: "CULTURE",
    title: "What we keep when the season changes",
    author: "Nina James",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",
    className: "story-card--morning",
  },
];

const features = [
  {
    icon: PenLine,
    title: "Room to find your voice",
    description:
      "A calm, considered writing space that lets your words take the lead.",
  },
  {
    icon: BookOpen,
    title: "A home that feels like yours",
    description:
      "Make a publication with your own point of view, look, and little details.",
  },
  {
    icon: Heart,
    title: "Readers who really read",
    description:
      "Build lasting connections with people who care about what you have to say.",
  },
];

export default function Home() {
  return (
    <main className="serif-home">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="wordmark" href="/" aria-label="Serif home">
            serif<span>.</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <Link href="#why-serif">Why Serif</Link>
            <Link href="#stories">Stories</Link>
          </nav>

          <div className="header-actions">
            <Link className="header-login" href="/auth/login">
              Log in
            </Link>
            <Link className="button button--dark button--small" href="/auth/sign-up">
              Get started <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow__spark"><Sparkles aria-hidden="true" size={14} /></span>
            A little more room for the good stuff
          </div>
          <h1>
            Your words
            <br />
            deserve a <em>home.</em>
          </h1>
          <p className="hero-description">
            A thoughtful place to write, publish, and find your people. Less
            noise, more meaning — just the way it should be.
          </p>
          <div className="hero-actions">
            <Link className="button button--dark" href="/auth/sign-up">
              Start your story <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link className="text-link" href="#stories">
              Take a look around <ArrowDown aria-hidden="true" size={15} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note__line" />
            <span>For the curious, the thoughtful, the still-figuring-it-out.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="A featured story from the Serif community">
          <div className="hero-art__image" />
          <div className="hero-art__topline">
            <span><span className="status-dot" /> THE SUNDAY LETTER</span>
            <span>VOL. 08</span>
          </div>
          <div className="hero-story">
            <span className="hero-story__category">NOTES ON BEGINNING</span>
            <h2>“Maybe the point is to begin before you feel ready.”</h2>
            <div className="hero-story__author">
              <span className="author-mark">A</span>
              <span>
                <strong>Alex Rivera</strong>
                <small>Writer &amp; daydreamer</small>
              </span>
              <span className="hero-story__read">4 min read</span>
            </div>
          </div>
          <div className="hero-art__note">
            <Feather aria-hidden="true" size={15} />
            <span>Made for the words that stay with you</span>
          </div>
          <div className="hero-art__sticker" aria-hidden="true">
            <span>WRITE</span>
            <span>YOUR WAY</span>
            <span className="sticker-star">✳</span>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Your words, your space, your people">
        <div className="ticker__inner">
          <span>YOUR WORDS</span><i>✳</i><span>YOUR SPACE</span><i>✳</i>
          <span>YOUR PEOPLE</span><i>✳</i><span>YOUR WORDS</span><i>✳</i>
          <span>YOUR SPACE</span><i>✳</i><span>YOUR PEOPLE</span>
        </div>
      </div>

      <section className="features section-shell" id="why-serif">
        <div className="section-heading">
          <p className="section-kicker">A BETTER KIND OF PLATFORM</p>
          <h2>Made for the <em>meaningful.</em></h2>
          <p className="section-intro">
            The internet moves fast. Your ideas don’t have to.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article className="feature-card" key={title}>
              <div className="feature-card__top">
                <span className="feature-card__icon"><Icon aria-hidden="true" size={19} /></span>
                <span className="feature-card__number">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="feature-card__rule" />
            </article>
          ))}
        </div>
      </section>

      <section className="stories-section" id="stories">
        <div className="section-shell">
          <div className="stories-heading">
            <div>
              <p className="section-kicker">A FEW GOOD READS</p>
              <h2>Words worth <em>your while.</em></h2>
            </div>
            <p className="stories-aside">
              A glimpse at what people are making on Serif.
            </p>
          </div>
          <div className="story-grid">
            {stories.map((story) => (
              <article className={`story-card ${story.className}`} key={story.title}>
                <div
                  className="story-card__image"
                  style={{ backgroundImage: `url("${story.image}")` }}
                  role="img"
                  aria-label={`${story.category} story cover`}
                >
                  <span className="story-card__tag">{story.category}</span>
                  <span className="story-card__arrow"><ArrowUpRight aria-hidden="true" size={17} /></span>
                </div>
                <div className="story-card__body">
                  <h3>{story.title}</h3>
                  <div className="story-card__meta">
                    <span>{story.author}</span><span>{story.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta section-shell">
        <div className="closing-cta__ornament" aria-hidden="true">✳</div>
        <p className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2>Come make a little <em>space.</em></h2>
        <p>Bring your ideas, your half-finished drafts, your whole self.</p>
        <Link className="button button--light" href="/auth/sign-up">
          Find your place <ArrowRight aria-hidden="true" size={17} />
        </Link>
        <span className="closing-cta__footnote">Free to start. Yours to make.</span>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <Link className="wordmark wordmark--footer" href="/" aria-label="Serif home">
            serif<span>.</span>
          </Link>
          <p>A home for good words and the people behind them.</p>
          <div className="site-footer__links">
            <Link href="#why-serif">About</Link>
            <Link href="#stories">Stories</Link>
            <Link href="/auth/login">Log in</Link>
          </div>
          <span className="site-footer__copyright">© 2026 Serif</span>
        </div>
      </footer>
    </main>
  );
}
