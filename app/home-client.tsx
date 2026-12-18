'use client';

import Image from 'next/image';
import Link from '@/lib/site-link';
import { type ReactNode, useState } from 'react';
import { journalPostsByDate } from '@/lib/journal';

type Locale = 'zh' | 'en';

const copy = {
  zh: {
    nav: ['游戏', 'Medicine AI', '文章', '联系'],
    heroLabel: '打破既定边界',
    heroTitle: <>为未知，<br /><em>创造新的可能。</em></>,
    heroIntro: '打破对称是一家来自成都的科技公司。我们用 AI 辅助原创游戏和数字影像制作，也在 Medicine AI 领域研究蛋白质系统。',
    heroPrimary: '进入游戏工作室',
    heroSecondary: '进入 Medicine AI',
    fields: ['艾比之星 · 3D 重制版', '理解生命的复杂语言'],
    sectionLabel: '我们的工作 / WHAT WE DO',
    sectionTitle: <>两个尺度，<br />同一种<em>探索精神。</em></>,
    sectionIntro: '在游戏里，我们用几何描述一条路、一阵风和子弹的轨迹。在 Medicine AI 研究中，我们关注蛋白质的结构与状态。两项工作都从同一个问题出发，怎样把观察到的规律写成可以验证的模型？',
    gameKicker: 'GAME STUDIO / 原创游戏与影像',
    gameTitle: '同一座山城，两种讲法。',
    gameBody: '在《艾比之星》3D 重制版里，艾比要穿过钢厂。在制作中的音乐短片里，镜头从家门口的球场出发，沿江走向发射场。我们用 AI 辅助角色、场景和动作制作，让同一组素材在游戏和影像里各自讲故事。',
    gameProduct: '2018 年发行 · 像素原作',
    gameName: '艾比之星',
    gameDesc: '末世像素风动作 Roguelike。一位少女，一颗异星，和一场仍在继续的冒险。',
    gameMetrics: [['约 14 万', '下载'], ['约 10 万', '关注'], ['8.4', '评分']],
    gameCta: '查看 3D 重制版开发记录',
    gameDirectionCta: '查看游戏工作室',
    bioKicker: 'MEDICINE AI / 蛋白质智能',
    bioTitle: '把结构、状态与实验连接起来。',
    bioBody: '我们以 Protein Intelligence 为研究方向，建立“证据 → 预测 → 区分性实验 → 数据回流”的可追溯闭环。模型帮助缩小空间，实验保留最终判决权。',
    bioStatus: 'RESEARCH IN PROGRESS / 研究进行中',
    bioDirectionCta: '查看 Medicine AI',
    bioAreas: [['01', '结构与构象集合'], ['02', '实验派生监督'], ['03', '可追溯研究工作流']],
    journalLabel: '文章与研究日志 / NOTES & STORIES',
    journalTitle: '两条方向，各自留下自己的思考与进展。',
    journalIntro: '游戏文章与 Medicine AI 研究笔记分开呈现。每条路线都有自己的问题、证据与迭代节奏。',
    journalCta: '阅读文章',
    journalArchiveCta: '查看全部文章',
    gameNotesTitle: '游戏制作与 AI',
    gameNotesIntro: '从几何与信息论到武器和关卡，记录我们如何把理论做成可玩的体验。',
    medicineNotesTitle: 'Medicine AI 研究笔记',
    medicineNotesIntro: '蛋白质结构、状态、实验监督与可追溯研究工作流。',
    directionCta: '进入方向',
    principleLabel: '我们的理念 / HOW WE THINK',
    principleTitle: '真正的新东西，往往发生在边界被重新定义的时候。',
    principles: [
      ['01', '从真实问题出发', '不追逐技术名词。先理解玩家与研究者真正需要解决的难题。'],
      ['02', '做可以验证的事', '把大胆想法拆成可体验、可测量、可持续改进的产品。'],
      ['03', '保留长期耐心', '对创作与研究都保持诚实，用时间建立质量与信任。'],
    ],
    aboutLabel: 'BREAK SYMMETRY',
    aboutTitle: <>我们不想预测未来。<br /><em>我们想参与创造它。</em></>,
    aboutBody: '成都打破对称科技有限公司专注原创游戏、数字影像和 Medicine AI 研究。从游戏里的共形流场到蛋白质系统的建模，我们用数学和人工智能探索复杂现象，把想法交给作品和实验去检验。',
    contactLabel: '一起打破下一个边界',
    contactTitle: '有游戏、技术或 Medicine AI 方向的合作想法？',
    contactBody: '欢迎与我们交流研发、产品与长期合作机会。',
    contactCta: '写信给我们',
    githubCta: '访问 GitHub',
    communityCta: '访问《艾比之星》社区',
    footerNote: '原创游戏与影像 × Medicine AI · 成都，中国',
  },
  en: {
    nav: ['Games', 'Medicine AI', 'Notes', 'Contact'],
    heroLabel: 'BREAK THE EXPECTED',
    heroTitle: <>Creating new possibilities<br /><em>for the unknown.</em></>,
    heroIntro: 'Based in Chengdu, Break Symmetry uses AI to create original games and films. Our Medicine AI research explores protein systems.',
    heroPrimary: 'Enter Game Studio',
    heroSecondary: 'Enter Medicine AI',
    fields: ['Abby Star · 3D Remake', 'Reading the complex language of life'],
    sectionLabel: 'WHAT WE DO / 我们的工作',
    sectionTitle: <>Two scales.<br />One spirit of <em>exploration.</em></>,
    sectionIntro: 'In our games, geometry describes the curve of a road and the path of a projectile. In Medicine AI, we study protein structures and states. Both start with a question. How can we turn what we observe into a model we can test?',
    gameKicker: 'GAME STUDIO / GAMES & FILM',
    gameTitle: 'One town, two ways to tell its story.',
    gameBody: 'In the 3D remake of Abby Star, Abby fights her way across a steelworks. In our music video in progress, the camera follows the river from a neighborhood basketball court to the launch site. AI helps us build the characters, scenery and movement that both stories share.',
    gameProduct: '2018 · ORIGINAL PIXEL GAME',
    gameName: 'Abby Star',
    gameDesc: 'A post-apocalyptic pixel action roguelike. One girl, one alien world, and an adventure that is still evolving.',
    gameMetrics: [['~140K', 'Downloads'], ['~100K', 'Followers'], ['8.4', 'Rating']],
    gameCta: 'Explore the 3D remake in development',
    gameDirectionCta: 'Visit Game Studio',
    bioKicker: 'MEDICINE AI / PROTEIN INTELLIGENCE',
    bioTitle: 'Connecting structures, states and experiments.',
    bioBody: 'We are building a traceable evidence → prediction → discriminating experiment → feedback loop. Models narrow the search space; experiments retain the final say.',
    bioStatus: 'RESEARCH IN PROGRESS',
    bioDirectionCta: 'Visit Medicine AI',
    bioAreas: [['01', 'Structures & ensembles'], ['02', 'Experimental supervision'], ['03', 'Traceable research workflows']],
    journalLabel: 'NOTES & STORIES / 文章与研究日志',
    journalTitle: 'Two directions, each with its own body of work.',
    journalIntro: 'Game writing and Medicine AI research notes now have separate homes, reflecting their different questions, evidence and pace of iteration.',
    journalCta: 'Read article',
    journalArchiveCta: 'View all articles',
    gameNotesTitle: 'Games & AI',
    gameNotesIntro: 'How geometry and information theory inform the design of weapons, levels and game systems.',
    medicineNotesTitle: 'Medicine AI research notes',
    medicineNotesIntro: 'Protein structures, states, experimental supervision and traceable research workflows.',
    directionCta: 'Enter direction',
    principleLabel: 'HOW WE THINK / 我们的理念',
    principleTitle: 'The genuinely new often appears when a boundary is redefined.',
    principles: [
      ['01', 'Start with real problems', 'We begin with the challenges players and researchers actually need to solve.'],
      ['02', 'Build what can be tested', 'Bold ideas become experiences and tools that can be measured and improved.'],
      ['03', 'Stay patient for the long run', 'We treat both creation and research honestly, earning quality and trust over time.'],
    ],
    aboutLabel: 'BREAK SYMMETRY',
    aboutTitle: <>We do not want to predict the future.<br /><em>We want to help create it.</em></>,
    aboutBody: 'Chengdu Break Symmetry Technology creates original games and films and conducts Medicine AI research. We use mathematics and AI to study complex systems, from the flow fields in our games to models of protein structure.',
    contactLabel: 'LET’S BREAK THE NEXT BOUNDARY',
    contactTitle: 'Exploring a collaboration in games, technology or Medicine AI?',
    contactBody: 'We welcome conversations around R&D, products and long-term partnerships.',
    contactCta: 'Email us',
    githubCta: 'Visit GitHub',
    communityCta: 'Visit the Abby Star community',
    footerNote: 'Games & Film × Medicine AI · Chengdu, China',
  },
};

type HomeClientProps = {
  companyName: string;
  domesticDomainLink?: ReactNode;
  domesticFilingLinks?: ReactNode;
  domesticLegalLinks?: ReactNode;
  initialLocale: Locale;
};

export default function HomeClient({
  companyName,
  domesticDomainLink,
  domesticFilingLinks,
  domesticLegalLinks,
  initialLocale,
}: HomeClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const t = copy[locale];
  const remakeHref = locale === 'zh' ? '/abbystar3d/' : '/abbystar3d/en.html';
  const gamePosts = journalPostsByDate.filter((post) => post.category !== 'MEDICINE AI');
  const medicinePosts = journalPostsByDate.filter((post) => post.category === 'MEDICINE AI');

  const toggleLocale = () => setLocale((current) => current === 'zh' ? 'en' : 'zh');

  return (
    <main lang={locale === 'zh' ? 'zh-CN' : 'en'}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={locale === 'zh' ? '打破对称科技首页' : 'Break Symmetry home'}>
          <Image src="/brand-mark.jpeg" alt="" width={48} height={48} className="brand-mark" priority />
          <span className="brand-name"><strong>打破对称</strong><small>BREAK SYMMETRY</small></span>
        </a>
        <nav aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}>
          <Link href="/games">{t.nav[0]}</Link><Link href="/medicine-ai">{t.nav[1]}</Link><a href="#journal">{t.nav[2]}</a><a href="#contact">{t.nav[3]}</a>
        </nav>
        <button className="language-switch" type="button" onClick={toggleLocale} aria-label={locale === 'zh' ? 'Switch to English' : '切换至中文'}>{locale === 'zh' ? 'EN' : '中文'}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> {t.heroLabel}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-intro">{t.heroIntro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/games">{t.heroPrimary} <span>↗</span></Link>
            <Link className="button button-ghost" href="/medicine-ai">{t.heroSecondary} <span>↗</span></Link>
          </div>
        </div>
        <div className="hero-stage" aria-label={locale === 'zh' ? '游戏开发与 Bio AI 两条业务线' : 'Game development and Bio AI'}>
          <a className="field-card field-game" href={remakeHref}>
            <div className="field-visual"><Image src="/abbystar3d/home.webp" alt={locale === 'zh' ? '《艾比之星》3D 重制版中凤凰树下的新住宅' : 'A new home beneath the flame tree in the 3D remake of Abby Star'} fill sizes="(max-width: 900px) 80vw, 38vw" className="game-image" priority /></div>
            <div className="field-meta"><span>01 / {locale === 'zh' ? '开发中' : 'IN DEVELOPMENT'}</span><strong>{t.fields[0]}</strong><i>↗</i></div>
          </a>
          <Link className="field-card field-bio" href="/medicine-ai">
            <div className="bio-visual" aria-hidden="true"><span className="bio-core">AI</span><i className="bio-node node-a" /><i className="bio-node node-b" /><i className="bio-node node-c" /><i className="bio-node node-d" /></div>
            <div className="field-meta"><span>02 / MEDICINE AI</span><strong>{t.fields[1]}</strong><i>↗</i></div>
          </Link>
        </div>
        <p className="hero-note">CHENGDU · CHINA <span>→</span> WORLDWIDE</p>
      </section>

      <section className="work-intro" id="work">
        <div className="section-index"><span>01</span><i /></div>
        <div className="intro-heading">
          <p className="section-label">{t.sectionLabel}</p>
          <h2>{t.sectionTitle}</h2>
        </div>
        <p className="intro-body">{t.sectionIntro}</p>
      </section>

      <section className="game-section">
        <div className="game-art">
          <Image src="/abbystar3d/river.webp" alt={locale === 'zh' ? '《艾比之星》住宅沙盘里的临水弧形公路和通往屋后的桥' : 'A waterfront road curves toward a bridge behind the house in Abby Star'} fill sizes="(max-width: 980px) 100vw, 54vw" className="remake-image" />
          <div className="art-stamp"><span>{locale === 'zh' ? '临水公路 · 开发中' : 'WATERFRONT ROAD'}</span><strong>ABBY<br />STAR 3D</strong></div>
        </div>
        <div className="game-content">
          <p className="section-label blue-label">{t.gameKicker}</p>
          <h2>{t.gameTitle}</h2>
          <p className="body-copy">{t.gameBody}</p>
          <a className="section-direction-link" href={remakeHref}>{t.gameCta} <span>↗</span></a>
          <div className="product-card">
            <small>{t.gameProduct}</small>
            <div className="product-title"><strong>{t.gameName}</strong><span>TapTap · 2026.12</span></div>
            <p>{t.gameDesc}</p>
            <div className="metrics">
              {t.gameMetrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
            <div className="product-links">
              <a href="https://www.taptap.cn/app/78946" target="_blank" rel="noreferrer">TapTap ↗</a>
              <a href="https://apps.apple.com/cn/app/id6738670394" target="_blank" rel="noreferrer">App Store ↗</a>
              <a href="https://play.google.com/store/apps/details?id=com.BreakSymmetry.AbbyStar" target="_blank" rel="noreferrer">Google Play ↗</a>
            </div>
          </div>
          <Link className="section-direction-link" href="/games">{t.gameDirectionCta} <span>↗</span></Link>
        </div>
      </section>

      <section className="bio-section">
        <div className="bio-copy">
          <p className="section-label acid-label">{t.bioKicker}</p>
          <h2>{t.bioTitle}</h2>
          <p className="body-copy">{t.bioBody}</p>
          <span className="status-pill"><i /> {t.bioStatus}</span>
          <Link className="section-direction-link section-direction-link-light" href="/medicine-ai">{t.bioDirectionCta} <span>↗</span></Link>
        </div>
        <div className="bio-system" aria-hidden="true">
          <div className="bio-system-grid" />
          <div className="system-ring ring-outer" /><div className="system-ring ring-inner" />
          <span className="system-center">BIO<br /><strong>AI</strong></span>
          <span className="system-data data-one">SEQ_01<br />A C G T</span>
          <span className="system-data data-two">MODEL<br />0.982</span>
          <span className="system-data data-three">KNOWLEDGE<br />CONNECTED</span>
        </div>
        <div className="bio-areas">
          {t.bioAreas.map(([number, area]) => <div key={number}><span>{number}</span><strong>{area}</strong><i>↗</i></div>)}
        </div>
      </section>

      <section className="journal-section" id="journal">
        <div className="journal-section-heading">
          <div>
            <p className="section-label">{t.journalLabel}</p>
            <h2>{t.journalTitle}</h2>
          </div>
          <p>{t.journalIntro}</p>
        </div>
        <div className="journal-tracks">
          {[
            { key: 'game', number: '01', title: t.gameNotesTitle, intro: t.gameNotesIntro, href: '/games#notes', posts: gamePosts.slice(0, 3) },
            { key: 'medicine', number: '02', title: t.medicineNotesTitle, intro: t.medicineNotesIntro, href: '/medicine-ai#notes', posts: medicinePosts },
          ].map((track) => (
            <section className={`journal-track journal-track-${track.key}`} key={track.key}>
              <header>
                <span>{track.number}</span>
                <div><h3>{track.title}</h3><p>{track.intro}</p></div>
              </header>
              <div className="journal-track-list">
                {track.posts.map((post) => (
                  <Link className="journal-track-card" href={`/journal/${post.slug}`} key={post.slug}>
                    <small>{post.category} · {post.date}</small>
                    <h4>{post.title[locale]}</h4>
                    <p>{post.summary[locale]}</p>
                    <span>{t.journalCta} ↗</span>
                  </Link>
                ))}
              </div>
              <Link className="journal-track-enter" href={track.href}>{t.directionCta} <span>↗</span></Link>
            </section>
          ))}
        </div>
        <Link className="journal-all" href="/journal">{t.journalArchiveCta} <span>↗</span></Link>
      </section>

      <section className="principles" id="about">
        <div className="principle-lead">
          <p className="section-label">{t.principleLabel}</p>
          <h2>{t.principleTitle}</h2>
        </div>
        <div className="principle-list">
          {t.principles.map(([number, title, body]) => (
            <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="about-mark" aria-hidden="true"><Image src="/brand-mark.jpeg" alt="" width={250} height={250} /></div>
        <div className="about-copy">
          <p className="section-label acid-label">{t.aboutLabel}</p>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutBody}</p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-label">{t.contactLabel}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactBody}</p>
        <div className="contact-actions">
          <a className="button button-dark" href="mailto:info@breaksymmetry.net">{t.contactCta} <span>↗</span></a>
          <a className="text-link" href="https://github.com/BreakSymmetry" target="_blank" rel="noreferrer">{t.githubCta} ↗</a>
          <a className="text-link" href="https://www.taptap.cn/app/78946" target="_blank" rel="noreferrer">{t.communityCta} ↗</a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><Image src="/brand-mark.jpeg" alt="" width={44} height={44} className="brand-mark" /><span className="brand-name"><strong>打破对称</strong><small>BREAK SYMMETRY</small></span></a>
        <p>{t.footerNote}</p>
        <div className="footer-domains">
          {domesticDomainLink}
          <a href="https://breaksymmetry.net">.NET</a>
          <button type="button" onClick={toggleLocale}>{locale === 'zh' ? 'ENGLISH' : '中文'}</button>
        </div>
        <div className="footer-legal">
          <span>{companyName}</span>
          {domesticLegalLinks}
          <a href="mailto:info@breaksymmetry.net">info@breaksymmetry.net</a>
        </div>
        <div className="footer-filing">
          {domesticFilingLinks}
          <span>© {new Date().getFullYear()} BREAK SYMMETRY TECHNOLOGY</span>
        </div>
      </footer>
    </main>
  );
}
