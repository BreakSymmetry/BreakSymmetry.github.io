import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/lib/site-link';
import { journalPostsByDate } from '@/lib/journal';
import { isChinaSite, siteOrigin } from '@/lib/site-variant';

const gamePosts = journalPostsByDate.filter((post) => post.category !== 'MEDICINE AI');
const locale = isChinaSite ? 'zh' : 'en';

const remakeHref = isChinaSite ? '/abbystar3d/' : '/abbystar3d/en.html';
const description = isChinaSite
  ? '打破对称用 AI 辅助原创游戏和影像制作。查看《艾比之星》3D 重制版的多场景试作、玩法研究和像素原作。'
  : 'Break Symmetry makes original games and films with AI. Explore the 3D remake of Abby Star, our gameplay research and the original pixel game.';

export const metadata: Metadata = {
  title: isChinaSite ? '游戏开发' : 'Game Studio',
  description,
  alternates: { canonical: `${siteOrigin}/games` },
  openGraph: {
    type: 'website',
    url: `${siteOrigin}/games`,
    title: isChinaSite ? '游戏开发 | 打破对称科技' : 'Game Studio | Break Symmetry',
    description,
    images: [{ url: `${siteOrigin}/abbystar3d/fire.webp`, alt: isChinaSite ? '艾比之星 3D 版开发画面' : 'Abby Star 3D in development' }],
  },
  twitter: {
    title: isChinaSite ? '游戏开发 | 打破对称科技' : 'Game Studio | Break Symmetry',
    description,
    images: [`${siteOrigin}/abbystar3d/fire.webp`],
  },
};

export default function GamesPage() {
  return (
    <main className="direction-page direction-game">
      <header className="direction-header">
        <Link className="brand" href="/">
          <Image src="/brand-mark.jpeg" alt="" width={44} height={44} className="brand-mark" priority />
          <span className="brand-name"><strong>打破对称</strong><small>BREAK SYMMETRY</small></span>
        </Link>
        <nav><Link href="/medicine-ai">MEDICINE AI ↗</Link><Link href="/journal#game">{isChinaSite ? '游戏文章' : 'GAME NOTES'}</Link></nav>
      </header>

      <section className="direction-main-hero">
        <div className="direction-hero-copy">
          <p>01 / {isChinaSite ? '原创游戏与影像' : 'GAMES & FILM'}</p>
          <h1>{isChinaSite ? <>创造可以<br />进入的世界。</> : <>Building worlds<br />you can enter.</>}</h1>
          <p className="direction-lead">{isChinaSite
            ? '我们把西南山城的记忆、几何和工业现场带进原创游戏与影像。借助 AI，我们在不同场景里试验角色动作、战斗和镜头语言。'
            : 'Our games and films draw on geometry and the industrial landscapes of southwest China. We use AI to explore character movement, combat and camera work across scenes.'}</p>
          <p className="game-release">{isChinaSite
            ? '《艾比之星》3D 重制版正在开发。钢铁城是首个计划交付的场景，首期拟在微信小游戏发布。'
            : 'The 3D remake of Abby Star is in development. We plan to launch on WeChat Mini Games, starting with Steelworks.'}</p>
          <div className="direction-actions">
            <a className="button button-primary" href={remakeHref}>{isChinaSite ? '看 3D 重制版进展' : 'Explore Abby Star 3D'} <span>↗</span></a>
            <Link className="direction-text-link" href="/gameinfo">{isChinaSite ? '像素原作' : 'ORIGINAL GAME'} ↗</Link>
            <a className="direction-text-link" href="https://github.com/BreakSymmetry" target="_blank" rel="noreferrer">GITHUB ↗</a>
          </div>
        </div>
        <a className="direction-game-visual" href={remakeHref}>
          <Image src="/abbystar3d/fire.webp" alt={isChinaSite ? '《艾比之星》3D 重制版开发画面' : 'Abby Star 3D in development'} fill sizes="(max-width: 900px) 100vw, 48vw" priority />
          <span>ABBY STAR 3D / {isChinaSite ? '开发中' : 'WORK IN PROGRESS'} ↗</span>
        </a>
      </section>

      <section className="direction-feature-strip" aria-label={isChinaSite ? '游戏方向' : 'Game focus'}>
        <div><span>01</span><strong>{isChinaSite ? '原创游戏与角色设计' : 'Original games and characters'}</strong></div>
        <div><span>02</span><strong>{isChinaSite ? '几何与信息论在玩法中的应用' : 'Geometry and information theory in play'}</strong></div>
        <div><span>03</span><strong>{isChinaSite ? 'AI 辅助动画与影像制作' : 'AI-assisted animation and film'}</strong></div>
      </section>

      <section className="direction-notes" id="notes">
        <header>
          <div><p>GAME NOTES / DEV ARCHIVE</p><h2>{isChinaSite ? '游戏文章' : 'Notes from the game studio'}</h2></div>
          <Link href="/journal#game">{isChinaSite ? '查看游戏文章' : 'VIEW GAME NOTES'} ↗</Link>
        </header>
        <div className="direction-note-list">
          {gamePosts.map((post, index) => (
            <Link className="direction-note-row" href={`/journal/${post.slug}`} key={post.slug}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><small>{post.category} · {post.date}</small><h3>{post.title[locale]}</h3><p>{post.summary[locale]}</p></div>
              <i>↗</i>
            </Link>
          ))}
        </div>
      </section>

      <footer className="direction-footer"><Link href="/">BREAK SYMMETRY</Link><a href="mailto:info@breaksymmetry.net">info@breaksymmetry.net</a></footer>
    </main>
  );
}
