import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, BriefcaseBusiness, Check, ChevronRight, Flower2, Heart, HeartHandshake, Menu, Sparkles, Sprout, UsersRound, X } from 'lucide-react';
import './style.css';

const original = 'https://alianca-girassol.vercel.app';

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#inicio" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Aliança Girassol, início"><span className="brand-mark"><Flower2 size={30} strokeWidth={1.8} /></span><span>aliança<span className="brand-accent">girassol</span><small>JUNTAS PARA FLORESCER</small></span></a>;
}

const pillars = [
  { icon: BriefcaseBusiness, number: '01', title: 'Trabalho que se adapta', text: 'Oportunidades flexíveis que respeitam sua rotina, seu tempo e tudo o que você é.' },
  { icon: HeartHandshake, number: '02', title: 'Uma rede que acolhe', text: 'Encontre apoio, compartilhe experiências e caminhe junto de quem entende você.' },
  { icon: Sprout, number: '03', title: 'Espaço para crescer', text: 'Aprenda no seu ritmo e descubra novos caminhos para sua vida profissional.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="header" id="inicio">
      <div className="container header-inner">
        <Brand />
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegação principal">
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Nossa história</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#pilares" onClick={() => setMenuOpen(false)}>O que oferecemos</a>
          <a href={`${original}/login/empresa`} className="nav-company">Para empresas <ArrowRight size={15} /></a>
        </nav>
        <a className="button button-dark header-cta" href={`${original}/login/mae`}>Quero fazer parte <ArrowRight size={16} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> UMA ALIANÇA POR MAIS POSSIBILIDADES</div>
            <h1>Para mães que cuidam. <em>Para sonhos que florescem.</em></h1>
            <p>Conectamos mães cuidadoras a oportunidades de trabalho mais flexíveis, com empatia, apoio e propósito.</p>
            <div className="hero-actions"><a href={`${original}/login/mae`} className="button button-gold">Sou mãe cuidadora <ArrowRight size={18} /></a><a href="#sobre" className="text-link">Conheça nossa história <ArrowRight size={16} /></a></div>
            <div className="hero-note"><span className="little-flower"><Flower2 size={18} /></span> Uma rede feita por pessoas, para pessoas.</div>
          </div>
          <div className="hero-visual">
            <div className="image-frame"><img src="/mae-e-filho.webp" alt="Mãe e filho compartilham um momento de carinho em casa" /></div>
            <div className="image-sticker"><Flower2 size={24} /><span>cuidar também<br /><strong>é potência.</strong></span></div>
            <div className="image-caption"><span>01 / 03</span> TODA HISTÓRIA MERECE FLORESCER</div>
            <div className="hero-sparkle"><Sparkles size={27} /></div>
          </div>
        </div>
        <div className="container hero-bottom"><a href="#sobre"><span><ArrowDown size={15} /></span> ROLE PARA DESCOBRIR</a><p>MAIS EMPATIA. MAIS OPORTUNIDADES. MAIS VOCÊ.</p></div>
      </section>

      <section className="intro section" id="sobre">
        <div className="container intro-grid">
          <div><div className="section-label"><span>01</span> NOSSA ESSÊNCIA</div><h2>Uma aliança que nasce da <em>vida real.</em></h2></div>
          <div className="intro-copy"><p className="lead">Acreditamos que nenhuma mãe deveria escolher entre cuidar de quem ama e realizar seus sonhos.</p><p>A Aliança Girassol nasceu para enfrentar a exclusão profissional de mães cuidadoras. Mais do que um portal de vagas, somos uma rede que une tecnologia, empatia e propósito para criar conexões humanas reais.</p><a href={`${original}/nossa-historia`} className="underlined-link">Conheça nossa história completa <ArrowRight size={16} /></a></div>
        </div>
        <div className="container quote-bar"><Flower2 size={27} /><p>“Inclusão não é apenas abrir portas. É compreender quem precisa atravessá-las.”</p><span>— ALIANÇA GIRASSOL</span></div>
      </section>

      <section className="pillars section" id="pilares">
        <div className="container"><div className="section-heading"><div><div className="section-label"><span>02</span> O QUE NOS MOVE</div><h2>Um jeito mais humano <br />de <em>seguir em frente.</em></h2></div><p>Cada jornada é única. Por isso, criamos um ecossistema que olha para você por inteiro.</p></div>
          <div className="pillar-grid">{pillars.map(({ icon: Icon, number, title, text }) => <article className="pillar-card" key={number}><div className="pillar-top"><span className="pillar-icon"><Icon size={23} strokeWidth={1.5} /></span><span>{number} / 03</span></div><h3>{title}</h3><p>{text}</p><a href="#como-funciona" aria-label={`Saiba mais sobre ${title}`}><ArrowRight size={18} /></a></article>)}</div>
        </div>
      </section>

      <section className="journey section" id="como-funciona"><div className="container journey-grid"><div className="journey-heading"><div className="section-label light-label"><span>03</span> COMO FUNCIONA</div><h2>Seu tempo.<br />Seu ritmo.<br /><em>Seu caminho.</em></h2><p>Um passo de cada vez, estamos aqui para ajudar você a encontrar oportunidades que façam sentido para a sua vida.</p><a href={`${original}/como-funciona`} className="button button-outline">Entenda como funciona <ArrowRight size={17} /></a><Flower2 className="journey-flower" size={180} strokeWidth={0.6} /></div><div className="steps"><div className="step"><span>01</span><div><h3>Conte sua história</h3><p>Compartilhe suas habilidades, sua disponibilidade e a realidade da sua rotina de cuidado.</p></div><ChevronRight size={20} /></div><div className="step"><span>02</span><div><h3>Encontre possibilidades</h3><p>Descubra oportunidades e conteúdos pensados para o seu perfil e suas necessidades.</p></div><ChevronRight size={20} /></div><div className="step"><span>03</span><div><h3>Floresça com a gente</h3><p>Conecte-se com uma rede de apoio e dê os próximos passos na sua jornada profissional.</p></div><ChevronRight size={20} /></div></div></div></section>

      <section className="community section"><div className="container community-grid"><div className="community-art"><div className="art-circle"><Flower2 size={132} strokeWidth={0.8} /><span>juntas<br /><em>florescemos.</em></span></div><span className="art-tag"><Heart size={15} fill="currentColor" /> FEITO COM ACOLHIMENTO</span></div><div className="community-copy"><div className="section-label"><span>04</span> NOSSA COMUNIDADE</div><h2>Quando uma floresce, <em>todas florescemos.</em></h2><p>Por trás de cada mãe cuidadora existe uma história, uma força e muitos sonhos. Aqui, você não precisa caminhar sozinha.</p><div className="community-points"><span><Check size={16} /> Uma rede de apoio de verdade</span><span><Check size={16} /> Oportunidades com flexibilidade</span><span><Check size={16} /> Crescimento no seu próprio tempo</span></div><a href={`${original}/login/mae`} className="button button-dark">Faça parte dessa aliança <ArrowRight size={17} /></a></div></div></section>

      <section className="cta"><div className="container cta-inner"><div><div className="section-label light-label"><span>✳</span> VAMOS JUNTAS?</div><h2>Um novo começo pode<br /><em>florescer aqui.</em></h2><p>Seja qual for o seu momento, há um lugar para você nesta aliança.</p></div><div className="cta-buttons"><a className="button button-gold" href={`${original}/login/mae`}>Sou mãe cuidadora <ArrowRight size={17} /></a><a className="button button-outline" href={`${original}/comece-gratis`}>Sou uma empresa <ArrowRight size={17} /></a></div><Flower2 className="cta-flower" size={230} strokeWidth={0.5} /></div></section>
    </main>
    <footer><div className="container footer-main"><div><Brand light /><p>Conectando histórias, cultivando<br />oportunidades e fazendo florescer.</p></div><div className="footer-links"><div><strong>EXPLORE</strong><a href="#sobre">Nossa história</a><a href="#como-funciona">Como funciona</a><a href="#pilares">O que oferecemos</a></div><div><strong>FAÇA PARTE</strong><a href={`${original}/login/mae`}>Sou mãe cuidadora</a><a href={`${original}/login/empresa`}>Sou uma empresa</a></div></div><div className="footer-icon"><UsersRound size={22} /><span>Uma aliança por<br /><strong>mais possibilidades.</strong></span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Aliança Girassol. Todos os direitos reservados.</span><span>FEITO COM CUIDADO E PROPÓSITO <Heart size={13} /></span></div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
