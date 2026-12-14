import { useEffect, useRef, useState } from 'react';
import './NewApp.css';
import {
  hero,
  videos,
  companyCharacters,
  personalCharacters,
  instagram,
  websites,
  apps,
  careers,
  skills,
} from './data';

const pad = (n) => String(n).padStart(2, '0');

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// 슬로건 뒤 장식 도형 (x, y = 화면 가운데에서 떨어진 거리)
const HERO_SHAPES = [
  { type: 'dot', x: '-36vw', y: '-22vh', size: 18, color: '#ff6b3d' },
  { type: 'ring', x: '-28vw', y: '19vh', size: 44, color: 'rgba(255,255,255,.55)' },
  { type: 'square', x: '-40vw', y: '5vh', size: 22, color: '#ffd166', rot: 20, side: true },
  { type: 'plus', x: '-20vw', y: '-30vh', size: 24, color: '#ff6b3d' },
  { type: 'tri', x: '30vw', y: '-24vh', size: 28, color: '#5dd3b6' },
  { type: 'dot', x: '38vw', y: '-6vh', size: 13, color: '#b9a5ff', side: true },
  { type: 'ring', x: '33vw', y: '22vh', size: 60, color: '#ff6b3d' },
  { type: 'box', x: '22vw', y: '31vh', size: 20, color: 'rgba(255,255,255,.6)', rot: -15 },
  { type: 'dot', x: '-10vw', y: '33vh', size: 9, color: '#fff' },
  { type: 'dot', x: '13vw', y: '-34vh', size: 11, color: '#ffd166' },
  { type: 'plus', x: '42vw', y: '9vh', size: 18, color: 'rgba(255,255,255,.7)', side: true },
  { type: 'dot', x: '-44vw', y: '-6vh', size: 30, color: '#5dd3b6', side: true },
];

function Hero() {
  const [run, setRun] = useState(0);
  return (
    <section className="np-hero" key={run} aria-label={`${hero.name} 소개`}>
      <div className="np-hero-layer np-hero-name">
        <h1>
          {hero.nameEn.split('').map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
        </h1>
        <p className="np-hero-en">{hero.name}</p>
        <i className="np-hero-bar" />
      </div>

      <div className="np-hero-layer np-hero-skills">
        <p className="np-hero-label">SKILLS</p>
        <ul>
          {hero.skills.map((s, i) => (
            <li key={s.name} style={{ '--d': `${3.3 + i * 0.2}s` }}>
              <img src={s.icon} alt="" />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 슬로건이 뜰 때 가운데에서 도형이 촥 퍼지며 사라짐 */}
      <div className="np-hero-deco" aria-hidden="true">
        {HERO_SHAPES.map((sh, i) => (
          <span
            key={i}
            className={`np-shape${sh.side ? ' side' : ''}`}
            style={{
              '--x': sh.x,
              '--y': sh.y,
              '--d': `${6.6 + i * 0.05}s`,
            }}
          >
            <i className={`np-sh-${sh.type}`} style={{ '--s': `${sh.size}px`, '--c': sh.color, '--r': `${sh.rot || 0}deg` }} />
          </span>
        ))}
      </div>

      <div className="np-hero-layer np-hero-slogan">
        <p className="np-hero-small">
          {hero.nameEn} <span>{hero.role}</span>
        </p>
        <h2>
          {hero.slogan.map((line, i) => (
            <span key={i} style={{ animationDelay: `${6.9 + i * 0.25}s` }}>
              {line}
            </span>
          ))}
        </h2>
      </div>

      <button className="np-hero-replay" onClick={() => setRun((r) => r + 1)}>
        ↺ 다시 보기
      </button>
      <span className="np-hero-scroll">SCROLL ↓</span>
    </section>
  );
}

function SectionHead({ no, title, count, children }) {
  return (
    <header className="np-sec-head">
      <div className="np-sec-title">
        <span className="np-mono">{no}</span>
        <h2>{title}</h2>
      </div>
      {count !== undefined && <span className="np-mono np-muted">{pad(count)}</span>}
      {children}
    </header>
  );
}

function VideoCard({ item, index, onOpen }) {
  return (
    <article className="np-video">
      <button className="np-video-thumb" onClick={() => onOpen(item)} aria-label={`${item.title} 재생`}>
        <img src={item.thumb} alt="" loading="lazy" />
        <span className="np-play">▶ 재생</span>
      </button>
      <div className="np-video-body">
        <div className="np-video-title">
          <span className="np-mono np-muted">{pad(index + 1)}</span>
          <h3>{item.title}</h3>
        </div>
        <p className="np-desc">{item.desc}</p>
        <dl className="np-credit">
          <dt>Tool</dt>
          <dd>{item.tool}</dd>
          <dt>작업</dt>
          <dd>{item.work}</dd>
          {item.source && (
            <>
              <dt>소스</dt>
              <dd>{item.source}</dd>
            </>
          )}
          {item.contribution && (
            <>
              <dt>기여도</dt>
              <dd>{item.contribution}</dd>
            </>
          )}
        </dl>
      </div>
    </article>
  );
}

function VideoModal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="np-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="np-modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="np-modal-bar">
          <span>{item.title}</span>
          <button onClick={onClose}>닫기 ✕</button>
        </div>
        <div className="np-modal-frame">
          {item.video ? (
            <iframe
              src={item.start ? `${item.video}${item.video.includes('?') ? '&' : '?'}start=${item.start}` : item.video}
              title={item.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="np-modal-empty">영상 준비 중입니다.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function GalleryModal({ item, onClose }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const total = item.gallery.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(current + 1);
      if (e.key === 'ArrowLeft') go(current - 1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  const go = (i) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };

  // 마우스로 끌어서 넘기기 (터치는 기본 스와이프 사용)
  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = track.current;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
    el.style.scrollSnapType = 'none';
    el.style.cursor = 'grabbing';
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = track.current;
    el.style.cursor = '';
    const dx = e.clientX - d.x;
    const start = Math.round(d.left / el.clientWidth);
    let target = start;
    if (dx < -el.clientWidth * 0.12) target = start + 1;
    if (dx > el.clientWidth * 0.12) target = start - 1;
    target = Math.max(0, Math.min(total - 1, target));
    el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' });
    setTimeout(() => {
      if (track.current) track.current.style.scrollSnapType = '';
    }, 450);
  };

  const onScroll = () => {
    const el = track.current;
    if (el && el.clientWidth) setCurrent(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  };

  const isPhone = item.device === 'phone';
  const screenStyle = isPhone ? undefined : { aspectRatio: String(item.ratio || 16 / 10) };

  return (
    <div className="np-modal np-device-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="np-device-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="np-device-top">
          <span>{item.name}</span>
          <button onClick={onClose}>닫기 ✕</button>
        </div>

        <div className="np-device-stage">
          <button
            className="np-device-arrow"
            onClick={() => go(current - 1)}
            disabled={current === 0}
            aria-label="이전"
          >
            ‹
          </button>

          <div className={isPhone ? 'np-phone' : 'np-monitor'} style={isPhone ? undefined : { '--r': item.ratio || 1.6 }}>
            <div className="np-device-bezel">
              <div className="np-device-screen" style={screenStyle}>
                <div
                  className="np-device-track"
                  ref={track}
                  onScroll={onScroll}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                >
                  {item.gallery.map((src, i) => (
                    <div className="np-device-slide" key={i}>
                      <img src={src} alt={`${item.name} 화면 ${i + 1}`} draggable="false" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {!isPhone && <div className="np-monitor-stand" />}
          </div>

          <button
            className="np-device-arrow"
            onClick={() => go(current + 1)}
            disabled={current === total - 1}
            aria-label="다음"
          >
            ›
          </button>
        </div>

        <div className="np-device-dots">
          {item.gallery.map((_, i) => (
            <button
              key={i}
              className={i === current ? 'on' : ''}
              onClick={() => go(i)}
              aria-label={`${i + 1}번째 화면`}
            />
          ))}
          <span className="np-mono">
            {current + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  );
}

function CharacterCard({ item }) {
  const [hover, setHover] = useState(false);
  const src = hover && item.gif ? item.gif : item.img;
  return (
    <figure
      className="np-char"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="np-char-img" style={{ backgroundColor: item.color }}>
        {src ? (
          <img src={src} alt={item.name} loading="lazy" />
        ) : (
          <span className="np-placeholder">이미지 / GIF<br />준비 중</span>
        )}
      </div>
      <figcaption>
        <strong>{item.name}</strong>
        {item.desc && <span>{item.desc}</span>}
      </figcaption>
    </figure>
  );
}

function SiteRow({ item, index, onGallery }) {
  const host = item.link ? item.link.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  return (
    <li className="np-site">
      <div className={item.mockup ? 'np-site-thumb np-mockup' : 'np-site-thumb'}>
        {!item.mockup && (
          <div className="np-browser-bar">
            <i /><i /><i />
            <span>{host || item.name}</span>
          </div>
        )}
        <div className="np-browser-body">
          {item.thumb ? (
            <img src={item.thumb} alt="" loading="lazy" />
          ) : (
            <span className="np-placeholder">스크린샷 준비 중</span>
          )}
        </div>
      </div>
      <div className="np-site-info">
        <div className="np-site-top">
          <span className="np-mono np-muted">{pad(index + 1)}</span>
          {item.year && <span className="np-mono np-muted">{item.year}</span>}
        </div>
        <h3>
          {item.name}
          {item.live && <span className="np-live">운영 중</span>}
        </h3>
        <p className="np-desc">{item.desc}</p>
        <p className="np-role">{item.role}</p>
        {item.contribution && <p className="np-contrib">기여도 {item.contribution}</p>}
        {item.note && <p className="np-note">※ {item.note}</p>}
        {(item.link || item.gallery) && (
          <div className="np-site-actions">
            {item.gallery && (
              <button className="np-link" onClick={() => onGallery(item)}>
                화면 보기 ({item.gallery.length})
              </button>
            )}
            {item.link && (
              <a className="np-link" href={item.link} target="_blank" rel="noreferrer">
                사이트 보기 ↗
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function NewApp() {
  const [playing, setPlaying] = useState(null);
  const [gallery, setGallery] = useState(null);

  useEffect(() => {
    document.title = '박혜림 포트폴리오';
  }, []);

  // 상단 메뉴 높이를 재서, 첫 화면이 그 아래로 화면 세로를 꽉 채우게 함
  useEffect(() => {
    const setTop = () => {
      const top = document.querySelector('.np-top');
      const root = document.querySelector('.np');
      if (top && root) root.style.setProperty('--np-top', `${top.offsetHeight}px`);
    };
    setTop();
    window.addEventListener('resize', setTop);
    return () => window.removeEventListener('resize', setTop);
  }, []);

  const aeVideos = videos.filter((v) => v.group === 'ae');
  const etcVideos = videos.filter((v) => v.group !== 'ae');

  const nav = [
    ['video', '영상'],
    ['character', '캐릭터'],
    ['web', '웹 · 앱'],
    ['about', '소개'],
  ];

  return (
    <div className="np">
      <header className="np-top">
        <button className="np-name" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          박혜림 <span>Park Hyerim</span>
        </button>
        <nav>
          {nav.map(([id, label]) => (
            <button key={id} onClick={() => scrollToId(id)}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <Hero />
        <section id="video" className="np-sec">
          <SectionHead no="01" title="영상" count={videos.length} />
          <h4 className="np-sub">After Effects 작업</h4>
          <div className="np-video-grid">
            {aeVideos.map((v, i) => (
              <VideoCard key={v.title} item={v} index={i} onOpen={setPlaying} />
            ))}
          </div>
          <h4 className="np-sub">편집 · 홍보 영상</h4>
          <div className="np-video-grid">
            {etcVideos.map((v, i) => (
              <VideoCard key={v.title} item={v} index={aeVideos.length + i} onOpen={setPlaying} />
            ))}
          </div>
        </section>

        <section id="character" className="np-sec">
          <SectionHead no="02" title="캐릭터" count={companyCharacters.length + personalCharacters.length} />
          <h4 className="np-sub">(주)섬김 캐릭터</h4>
          <div className="np-char-grid">
            {companyCharacters.map((c) => (
              <CharacterCard key={c.name} item={c} />
            ))}
          </div>
          <h4 className="np-sub">
            개인 캐릭터
            <a className="np-insta" href={instagram} target="_blank" rel="noreferrer">
              <span className="np-insta-icon" aria-hidden="true" />
              인스타그램에서 더 보기 ↗
            </a>
          </h4>
          <div className="np-char-grid">
            {personalCharacters.map((c) => (
              <CharacterCard key={c.name} item={c} />
            ))}
          </div>
        </section>

        <section id="web" className="np-sec">
          <SectionHead no="03" title="웹 · 앱" count={websites.length + apps.length} />
          <h4 className="np-sub">웹사이트</h4>
          <ul className="np-site-list">
            {websites.map((s, i) => (
              <SiteRow key={s.name} item={s} index={i} onGallery={setGallery} />
            ))}
          </ul>
          <h4 className="np-sub">앱 · 프로그램</h4>
          <ul className="np-site-list">
            {apps.map((s, i) => (
              <SiteRow key={s.name} item={s} index={websites.length + i} onGallery={setGallery} />
            ))}
          </ul>
        </section>

        <section id="about" className="np-sec">
          <SectionHead no="04" title="소개" />
          <div className="np-about">
            <div>
              <h4 className="np-sub">경력</h4>
              <ul className="np-career">
                {careers.map((c) => (
                  <li key={c.company}>
                    <span className="np-mono np-muted">{c.period}</span>
                    <div>
                      <strong>{c.company}</strong>
                      <em>{c.position}</em>
                      <p>{c.work}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="np-sub">스킬</h4>
              <ul className="np-skills">
                {skills.map((s) => (
                  <li key={s.group}>
                    <span>{s.group}</span>
                    <p>{s.items.join(', ')}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="np-foot">
        <span>© 2026 박혜림</span>
        <a href="#v1">이전 포트폴리오 보기 (2023) →</a>
      </footer>

      {playing && <VideoModal item={playing} onClose={() => setPlaying(null)} />}
      {gallery && <GalleryModal item={gallery} onClose={() => setGallery(null)} />}
    </div>
  );
}
