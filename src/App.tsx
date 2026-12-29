import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { APARAT_URL, PHONE_PRIMARY, PHONE_SECONDARY, copy, experience, projects, skills, type Language, type PortfolioProject } from './data';
import { experienceEnglish, projectEnglish, skillTitleEnglish } from './en';
import { FlowGraphic, Timeline, Viewfinder, Wave } from './Graphics';

const saved = (): Language => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'fa'; } catch { return 'fa'; } };
const fa = (s: string) => s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[+d]);

const typeFa: Record<string, string> = {
  'commercial-film': 'فیلم تبلیغاتی', education: 'مجموعه آموزشی', motion: 'موشن دوبعدی', 'ai-visuals': 'هوش مصنوعی مولد',
  goodwork: 'نرم‌افزار و داده', kronos: 'متاتریدر ۵', 'local-ai': 'مدل‌های محلی', 'quant-research': 'پژوهش کمّی',
};
const faSkill = (s: string) => s.replace('English · Intermediate', 'انگلیسی (متوسط)').replace('فارسی · زبان مادری', 'فارسی (زبان مادری)').replace(' · Intermediate', ' (متوسط)');

/* ------------------------------------------------------------------ */
/*  Assets                                                             */
/* ------------------------------------------------------------------ */

const IMAGE_EXT: Record<string, string> = { portrait: 'jpg' };

function Photo({ name, alt, className = '', eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  const ext = IMAGE_EXT[name] ?? 'webp';
  return (
    <figure className={`photo ${className}`}>
      <img
        src={`./media/${name}.${ext}`}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setMissing(true)}
      />
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Motion helpers                                                     */
/* ------------------------------------------------------------------ */

/** Splits a string into words wrapped in spans so each word can rise in sequence. */
function SplitText({ text, className = '' }: { text: string; className?: string }) {
  const words = useMemo(() => text.split(' '), [text]);
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text} </span>
      {words.map((w, i) => (
        <span className="split-word" aria-hidden="true" key={`${w}-${i}`}>
          <span className="split-inner" style={{ animationDelay: `${0.03 * i}s` }}>{w}</span>
        </span>
      ))}
    </span>
  );
}

/** Tracks scroll progress of the window (0..1) for the top playhead + parallax. */
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - innerHeight;
        setP(h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0);
      });
    };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    on();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return p;
}

/** Reveal-on-scroll via IntersectionObserver, applied to any element with .reveal. */
function useReveal(deps: unknown[]) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Active section for the nav highlight. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '');
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] },
    );
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ------------------------------------------------------------------ */
/*  Video player: muted loop preview + full playback                   */
/* ------------------------------------------------------------------ */

function Video({
  id, url, title, isFa, featured = false, eager = false,
}: { id: string; url: string; title: string; isFa: boolean; featured?: boolean; eager?: boolean }) {
  const [full, setFull] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hash = url.split('/').filter(Boolean).pop() ?? '';
  const embedSrc = `https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`;
  const previewSrc = `./media/preview-${id}.mp4`;

  // Play the muted preview only while it is on screen and the tab is visible.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || full || failed || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) { v.play().catch(() => {}); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.25 });
    io.observe(v);
    const onVis = () => { if (document.hidden) v.pause(); else v.play().catch(() => {}); };
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, [full, failed]);

  return (
    <div className={`player${featured ? ' player-featured' : ''}`}>
      <div className="video">
        {full ? (
          <iframe
            src={embedSrc}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : failed ? (
          <a className="poster poster-fallback" href={url} target="_blank" rel="noopener noreferrer">
            <Photo name={id} alt="" eager={eager} />
            <span className="poster-play" aria-hidden="true">▶</span>
            <span>{isFa ? 'پخش در آپارات' : 'Watch on Aparat'}: {title}</span>
          </a>
        ) : (
          <>
            <video
              ref={videoRef}
              className="preview-video"
              src={previewSrc}
              poster={`./media/${id}.webp`}
              muted
              loop
              playsInline
              preload={featured ? 'auto' : 'metadata'}
              aria-hidden="true"
              tabIndex={-1}
              onError={() => setFailed(true)}
            />
            <span className="video-scan" aria-hidden="true" />
            <button className="poster-hit" onClick={() => setFull(true)} aria-label={`${isFa ? 'پخش کامل' : 'Play full video'}: ${title}`}>
              <span className="poster-play" aria-hidden="true">▶</span>
              <span className="poster-label">{isFa ? 'پخش کامل' : 'Play full video'} · {title}</span>
            </button>
          </>
        )}
      </div>
      <div className="player-meta">
        <span className="player-badge">{full ? (isFa ? 'پخش کامل' : 'Full playback') : (isFa ? 'پیش‌نمایش بی‌صدا' : 'Silent preview')}</span>
        <a href={url} target="_blank" rel="noopener noreferrer">{isFa ? 'باز کردن در آپارات' : 'Open on Aparat'}</a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const flows: Record<string, [string, string][]> = {
  goodwork: [
    ['دریافت و اعتبارسنجی داده بازار', 'Market data ingestion and validation'],
    ['پردازش بلادرنگ در Backend', 'Real-time backend processing'],
    ['تحلیل رژیم بازار 4H و ریزساختار 30m', '4H regime and 30m microstructure analysis'],
    ['رابط React با نمودار و پنل‌ها', 'React interface: charts and panels'],
  ],
  kronos: [
    ['داده MetaTrader 5', 'MetaTrader 5 data'],
    ['بررسی زمان سرور و نرمال‌سازی UTC', 'Server time checks and UTC normalization'],
    ['اعتبارسنجی ساختار OHLC', 'OHLC validation'],
    ['استنتاج مدل و رسم پیش‌بینی روی نمودار', 'Model inference and forecast drawn on chart'],
  ],
};

const shots = ['goodwork', 'kronos'];

const NAV_IDS = ['home', 'work', 'projects', 'about', 'experience', 'contact'];

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [lang, setLang] = useState<Language>(saved);
  const isFa = lang === 'fa';
  const [zoom, setZoom] = useState('');
  const box = useRef<HTMLDialogElement>(null);
  const progress = useScrollProgress();

  const t = copy[lang];
  const tr = useCallback((p: PortfolioProject) => (isFa ? { ...p, type: typeFa[p.id] ?? p.type } : { ...p, ...projectEnglish[p.id] }), [isFa]);
  const films = useMemo(() => projects.filter(p => p.videoUrl).map(tr), [tr]);
  const others = useMemo(() => projects.filter(p => !p.videoUrl).map(tr), [tr]);

  const [hash, setHash] = useState(location.hash);
  const found = projects.find(p => shots.includes(p.id) && hash === `#case-${p.id}`);
  const study = found && tr(found);

  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);

  useEffect(() => {
    if (hash.startsWith('#case-')) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
    document.title = isFa ? 'حمیدرضا ابوالقاضی | پورتفولیو' : 'Hamid Reza Abolghazi | Portfolio';
    try { localStorage.setItem('lang', lang); } catch { /* storage blocked */ }
  }, [lang, isFa]);

  useEffect(() => { if (zoom) box.current?.showModal(); }, [zoom]);

  useReveal([lang, study?.id]);
  const active = useActiveSection(NAV_IDS);

  const closeZoom = () => { setZoom(''); box.current?.close(); };

  return (
    <>
      <div className="playhead" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <a className="skip-link" href="#work">{isFa ? 'رفتن به نمونه‌کارها' : 'Skip to work'}</a>

      <header className={`top${progress > 0.02 ? ' scrolled' : ''}`}>
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">ح</span>
          <span className="brand-name">{isFa ? 'حمیدرضا ابوالقاضی' : 'Hamid Reza Abolghazi'}</span>
        </a>
        <nav id="nav" aria-label={isFa ? 'ناوبری اصلی' : 'Main navigation'}>
          {t.nav.slice(1).map(n => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''}>{n.label}</a>
          ))}
          <a href="#contact" className={active === 'contact' ? 'is-active' : ''}>{t.contact}</a>
        </nav>
        <button className="lang-btn" onClick={() => setLang(isFa ? 'en' : 'fa')} aria-label={isFa ? 'Switch to English' : 'تغییر به فارسی'}>
          {isFa ? 'English' : 'فارسی'}
        </button>
      </header>

      {study && (
        <main className={`study wrap ${study.id}`} key={study.id}>
          <a className="back-link" href="#projects">{isFa ? '→ بازگشت به پروژه‌ها' : '← Back to projects'}</a>
          <div className="study-head">
            <p className="eyebrow">{study.type}</p>
            <h1>{study.title}</h1>
            <p className="roles">{study.subtitle}{study.status && ` · ${isFa ? study.status : 'In development'}`}</p>
            <p className="study-lead">{study.description}</p>
          </div>
          <button className="shot" onClick={() => setZoom(study.id)} aria-label={isFa ? 'بزرگ‌نمایی تصویر' : 'Enlarge image'}>
            <img src={`./media/${study.id}.${IMAGE_EXT[study.id] ?? 'webp'}`} alt={isFa ? `اسکرین‌شات ${study.title}` : `${study.title} screenshot`} />
          </button>
          <div className="study-grid">
            <div>
              <h2>{isFa ? 'مسیر داده (نمای مفهومی)' : 'Data flow (conceptual)'}</h2>
              <ol className="flow">
                {flows[study.id].map(([f, e], i) => (
                  <li key={e} style={{ animationDelay: `${i * 0.16}s` }}>{isFa ? f : e}</li>
                ))}
              </ol>
            </div>
            <div>
              <h2>{isFa ? 'قابلیت‌ها' : 'Capabilities'}</h2>
              <ul className="cap-list">{study.details.map(d => <li key={d}>{d}</li>)}</ul>
              <p className="tools" dir="ltr">{study.tools.join(' · ')}</p>
            </div>
          </div>
          <div className="actions"><a className="btn solid" href="#contact">{t.contact}</a></div>
        </main>
      )}

      <main hidden={!!study}>
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">{t.heroKicker}</p>
            <h1 className="hero-title">
              <SplitText text={t.heroTitle1} />
              <SplitText text={t.heroTitle2} className="hero-title-accent" />
              <SplitText text={t.heroTitle3} />
            </h1>
            <p className="hero-text">{t.heroText}</p>
            <div className="actions">
              <a className="btn solid" href="#work">{t.viewWork}</a>
              <a className="btn" href="#contact">{t.contact}</a>
            </div>
            <p className="note">{t.availability}</p>
            <dl className="stats">
              <div><dt dir="ltr">{isFa ? fa('400+') : '400+'}</dt><dd>{t.stat1}</dd></div>
              <div><dt dir="ltr">{isFa ? fa('7') : '7'}</dt><dd>{t.stat2}</dd></div>
              <div><dt dir="ltr">{isFa ? fa('5') : '5'}</dt><dd>{t.stat3}</dd></div>
            </dl>
          </div>
          <div className="hero-visual">
            <Photo name="portrait" alt={isFa ? 'حمیدرضا ابوالقاضی' : 'Hamid Reza Abolghazi'} className="portrait" eager />
            <span className="hero-frame" aria-hidden="true" />
            <span className="hero-glow" aria-hidden="true" />
            <Viewfinder />
            <p className="hero-caption" dir="ltr">HAMID REZA ABOLGHAZI · PORTFOLIO</p>
          </div>
        </section>

        <Timeline />

        {/* ---------------- WORK ---------------- */}
        <section id="work" className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.workEyebrow}</p>
            <h2>{t.workTitle}</h2>
            <p className="lead">{t.workText}</p>
          </div>
          {films.map((p, i) => (
            <article className={`film reveal${i % 2 ? ' film-alt' : ''}`} key={p.id}>
              <Video id={p.id} url={p.videoUrl!} title={p.title} isFa={isFa} eager={i === 0} />
              <div className="film-copy">
                <p className="eyebrow">{p.type}</p>
                <h3>{p.title}</h3>
                <p className="film-sub">{p.subtitle}</p>
                <p>{p.description}</p>
                <ul>{p.details.map(d => <li key={d}>{d}</li>)}</ul>
                <p className="tools" dir="ltr">{p.tools.join(' · ')}</p>
              </div>
            </article>
          ))}
          <a className="btn" href={APARAT_URL} target="_blank" rel="noopener noreferrer">{t.openArchive}</a>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section id="projects" className="dark">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{t.projectsEyebrow}</p>
              <h2>{t.projectsTitle}</h2>
              <p className="lead">{t.projectsText}</p>
              <FlowGraphic />
            </div>

            {others.filter(p => shots.includes(p.id)).map(p => (
              <article className={`case ${p.id} reveal`} key={p.id}>
                <div className="case-text">
                  <div>
                    <p className="eyebrow">{p.type}</p>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <ul className="cap-list">{p.details.slice(0, 3).map(d => <li key={d}>{d}</li>)}</ul>
                    <p className="tools" dir="ltr">{p.tools.join(' · ')}</p>
                    <a className="btn" href={`#case-${p.id}`}>{isFa ? 'معماری و جزئیات ←' : 'Architecture and details →'}</a>
                  </div>
                  <a className="shot" href={`#case-${p.id}`} aria-label={isFa ? `مطالعه موردی ${p.title}` : `${p.title} case study`}>
                    <img src={`./media/${p.id}.${IMAGE_EXT[p.id] ?? 'webp'}`} alt={isFa ? `اسکرین‌شات ${p.title}` : `${p.title} screenshot`} loading="lazy" />
                    <span className="shot-cta" aria-hidden="true">{isFa ? 'مطالعه موردی' : 'Case study'}</span>
                  </a>
                </div>
              </article>
            ))}

            <div className="proj-list">
              {others.filter(p => !shots.includes(p.id)).map(p => (
                <details className="proj reveal" key={p.id}>
                  <summary>
                    <span className="proj-type">{p.type}</span>
                    <h3>{p.title}</h3>
                    <span className="proj-sub">{p.subtitle}</span>
                  </summary>
                  <div className="proj-body">
                    <div>
                      <p>{p.description}</p>
                      <ul>{p.details.map(d => <li key={d}>{d}</li>)}</ul>
                      <p className="tools" dir="ltr">{p.tools.join(' · ')}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="wrap about reveal">
          <div className="section-head">
            <p className="eyebrow">{t.aboutEyebrow}</p>
            <h2>{t.aboutTitle}</h2>
          </div>
          <div className="about-grid">
            <p className="about-text">{t.aboutText}</p>
            <div className="about-edu">
              <h3>{t.educationTitle}</h3>
              <p><b>{t.degree}</b><br /><span>{t.university}</span></p>
              <p><b>{t.course}</b><br /><span>{t.courseOrg}</span></p>
            </div>
          </div>
        </section>

        {/* ---------------- EXPERIENCE + SKILLS ---------------- */}
        <section id="experience" className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.expEyebrow}</p>
            <h2>{t.expTitle}</h2>
          </div>
          <ol className="timeline">
            {experience.map(j => (isFa ? j : { ...j, ...experienceEnglish[j.id] })).map(j => (
              <li className="reveal" key={j.id}>
                <time>{j.period}</time>
                <div>
                  <h3>{j.role}</h3>
                  <b>{j.company}{isFa ? '، ' : ' — '}{j.location}</b>
                  <p>{j.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="section-head">
            <p className="eyebrow">{t.skillsEyebrow}</p>
            <h2>{t.skillsTitle}</h2>
          </div>
          <dl className="skills">
            {skills.map(g => (
              <div className="reveal" key={g.title}>
                <dt>{isFa ? g.title : skillTitleEnglish[g.title]}</dt>
                <dd>{(!isFa && g.title === 'زبان‌ها' ? ['Persian (native)', 'English (intermediate)'] : g.items).map((item, i) => (
                  <span key={item}>{i > 0 && (isFa ? '، ' : ', ')}<bdi>{isFa ? faSkill(item) : item.replace(' · ', ' – ')}</bdi></span>
                ))}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="dark contact">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">{t.contactEyebrow}</p>
              <h2>{t.contactTitle}</h2>
              <p className="lead">{t.contactText}</p>
              <Wave />
            </div>
            <div className="actions">
              {[PHONE_PRIMARY, PHONE_SECONDARY].map(n => (
                <a className="btn" dir="ltr" key={n} href={`tel:${n}`}>{isFa ? fa(n) : n}</a>
              ))}
              <a className="btn solid" href={APARAT_URL} target="_blank" rel="noopener noreferrer">{t.aparat}</a>
            </div>
            <footer className="site-footer">
              <span>{isFa ? 'حمیدرضا ابوالقاضی' : 'Hamid Reza Abolghazi'} · {t.footer}</span>
              <a href="#home">{t.backTop} ↑</a>
            </footer>
          </div>
        </section>
      </main>

      <dialog ref={box} aria-label={isFa ? 'نمایش بزرگ تصویر پروژه' : 'Enlarged project screenshot'} onClose={() => setZoom('')} onClick={e => { if (e.target === e.currentTarget) closeZoom(); }}>
        {zoom && <img src={`./media/${zoom}.${IMAGE_EXT[zoom] ?? 'webp'}`} alt={isFa ? `نمای بزرگ ${zoom}` : `${zoom} enlarged screenshot`} />}
        <button autoFocus onClick={closeZoom}>{t.close}</button>
      </dialog>
    </>
  );
}
