import Nav from '@/components/Nav'
import MenuCarousel from '@/components/MenuCarousel'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO FULLSCREEN */}
      <section className="hero" style={{position:"relative",height:"100vh",minHeight:600,display:"flex",alignItems:"flex-end",overflow:"hidden",background:"#080808"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"url('/hero.jpg')",backgroundSize:"cover",backgroundPosition:"center 30%",zIndex:0}} />
        <div style={{position:"absolute",inset:0,background:"rgba(8,8,8,0.52)",zIndex:1}} />
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom, transparent 20%, rgba(8,8,8,0.7) 70%, rgba(8,8,8,0.97) 100%)",zIndex:2}} />
        <div className="hero-content" style={{position:"relative",zIndex:3,width:"100%",padding:"0 3rem 5rem",display:"flex",alignItems:"flex-end",justifyContent:"space-between"}}>
          <div className="hero-text">
            <p className="hero-eyebrow">Japanese Fusion Food · Curitiba</p>
            <h1 className="hero-title">
              O sushi<br />que alimenta<br /><em>até a alma</em>
            </h1>
            <p className="hero-subtitle">
              Ingredientes frescos selecionados diariamente.<br />
              Rua Tabajaras, 714 — desde 2013.
            </p>
            <div className="hero-actions">
              <Link href="/reservas" className="btn-hero-mesa">
                Reservar uma mesa
              </Link>
              <a href="https://imaginumsushi.menudino.com/" target="_blank" rel="noopener noreferrer" className="btn-hero-primary">
                Peça Aqui
              </a>
              <a href="https://wa.me/554130823093" target="_blank" rel="noopener noreferrer" className="btn-hero-secondary">
                Falar com a gente 📲
              </a>
              <Link href="/cardapio" className="btn-hero-ghost">Ver Cardápio</Link>
            </div>
          </div>
          <div className="hero-info">
            <span><strong>Seg–Sáb</strong></span>
            <span>11h30–23h30</span>
            <span style={{marginTop:'0.5rem'}}><strong>Dom</strong></span>
            <span>Fechado</span>
            <span style={{marginTop:'0.5rem'}}><strong>(41) 3082-3093</strong></span>
          </div>
        </div>
      </section>

      <div className="wave-bar" />

      {/* DESTAQUES */}
      <section className="section" style={{padding:'0'}}>
        <div className="destaques-grid">
          <div className="destaque-item">
            <div className="destaque-icon">🍣</div>
            <h3>Ingredientes frescos</h3>
            <p>Selecionados e entregues diariamente para garantir frescor em cada peça.</p>
          </div>
          <div className="destaque-item">
            <div className="destaque-icon">🛒</div>
            <h3>Delivery online</h3>
            <p>Peça pelo nosso site interativo de delivery. Entregamos em Curitiba e região.</p>
          </div>
          <div className="destaque-item">
            <div className="destaque-icon">🎴</div>
            <h3>Menu Degustação</h3>
            <p>Rodízio a partir de R$ 189,90/pessoa no almoço de seg a sex. Jantar a partir de R$ 209,90 — exceto feriados.</p>
          </div>
          <div className="destaque-item">
            <div className="destaque-icon">📲</div>
            <h3>Reservas fáceis</h3>
            <p>Reserve sua mesa online em 1 minuto ou fale com a gente no WhatsApp. Atendemos grupos e eventos especiais.</p>
          </div>
        </div>
      </section>

      <div className="wave-bar" />

      {/* SOBRE */}
      <section className="section">
        <div className="container">
          <div className="sobre-grid">
            <div>
              <p className="tag-pill">Sobre o Imaginum</p>
              <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,4vw,3rem)',fontWeight:300,color:'var(--white)',lineHeight:1.15,marginBottom:'1.5rem'}}>
                Japanese Fusion Food<br /><em style={{fontStyle:'italic',color:'var(--gold)'}}>no coração de Curitiba</em>
              </h2>
              <p style={{marginBottom:'1rem'}}>
                O Imaginum Sushi nasceu da paixão pela culinária japonesa e do desejo de criar uma experiência gastronômica completa em Curitiba. Localizado na Rua Tabajaras, 714, na Vila Izabel, somos referência em Japanese Fusion Food na cidade.
              </p>
              <p>
                Trabalhamos com ingredientes frescos selecionados diariamente — salmão, atum e frutos do mar que garantem o sabor autêntico em cada peça que preparamos.
              </p>
              <div className="sobre-stats">
                <div className="stat"><div className="stat-num">4.8★</div><div className="stat-label">Nota no Google</div></div>
                <div className="stat"><div className="stat-num">2013</div><div className="stat-label">Fundação</div></div>
                <div className="stat"><div className="stat-num">100+</div><div className="stat-label">Itens no cardápio</div></div>
                <div className="stat"><div className="stat-num">Vila<br/>Izabel</div><div className="stat-label">Curitiba/PR</div></div>
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
              <div style={{position:'relative',aspectRatio:'1',borderRadius:4,overflow:'hidden',gridRow:'span 2'}}>
                <Image src="/fotos/combinado-misto.jpg" alt="Combinado misto Imaginum Sushi Curitiba" fill style={{objectFit:'cover'}} />
              </div>
              <div style={{position:'relative',aspectRatio:'1',borderRadius:4,overflow:'hidden'}}>
                <Image src="/fotos/sashimi.jpg" alt="Sashimis Imaginum Sushi Curitiba" fill style={{objectFit:'cover'}} />
              </div>
              <div style={{position:'relative',aspectRatio:'1',borderRadius:4,overflow:'hidden'}}>
                <Image src="/fotos/carpaccio.jpg" alt="Carpaccio Imaginum Sushi Curitiba" fill style={{objectFit:'cover'}} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wave-bar" />

      <MenuCarousel />

      <div className="wave-bar" style={{marginTop:0}} />

      {/* MENU DEGUSTAÇÃO */}
      <section className="section">
        <div className="container">
          <p className="tag-pill">Menu Degustação</p>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,4vw,3rem)',fontWeight:300,color:'var(--white)',lineHeight:1.15,marginBottom:'0.75rem'}}>
            Há quem chame de <em style={{fontStyle:'italic',color:'var(--gold)'}}>Rodízio</em>
          </h2>
          <p style={{marginBottom:'2.5rem',maxWidth:560,fontSize:'0.88rem'}}>
            Aqui no Imaginum chamamos de Menu Degustação. Individual e para consumo no local. Começamos com um mix de entradas e um combinado especial de sushis e sashimis — a partir daí, <strong style={{color:'var(--white)'}}>você repete o que quiser</strong> e ainda pode pedir mais da cozinha.
          </p>


          <div className="degust-banner">
            <Image src="/fotos/rodizio-completo.jpg" alt="Mesa completa do Menu Degustação Imaginum Sushi Curitiba" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 100vw, 1100px" />
            <div className="degust-banner-overlay" />
            <p className="degust-banner-caption">A experiência completa, direto na sua mesa</p>
          </div>

          <div className="degust-steps">
            <div className="degust-step">
              <div className="degust-step-photo">
                <span className="degust-step-num">01</span>
                <Image src="/fotos/entradas/entradas-mistas.jpg" alt="Entradas do Menu Degustação Imaginum Sushi" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 50vw, 20vw" />
              </div>
              <div className="degust-step-body">
                <p className="degust-step-title">Entradas</p>
                <p className="degust-step-desc">Ceviche, sunomono, guioza, shitake, edamame e mais opções quentes e frias pra abrir o apetite.</p>
              </div>
            </div>

            <div className="degust-step">
              <div className="degust-step-photo">
                <span className="degust-step-num">02</span>
                <Image src="/fotos/combinado-misto.jpg" alt="Combinado de sushis e sashimis do Menu Degustação Imaginum Sushi" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 50vw, 20vw" />
              </div>
              <div className="degust-step-body">
                <p className="degust-step-title">Combinado</p>
                <p className="degust-step-desc">Chega automaticamente: sashimis, niguiris e uramakis selecionados pela casa.</p>
              </div>
            </div>

            <div className="degust-step">
              <div className="degust-step-photo">
                <span className="degust-step-badge">Sem<br/>limite</span>
                <Image src="/fotos/sashimis/sashimi-misto.jpg" alt="Repetição de sashimis e niguiris no Menu Degustação Imaginum Sushi" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 50vw, 20vw" />
              </div>
              <div className="degust-step-body">
                <p className="degust-step-title">Repita à vontade</p>
                <p className="degust-step-desc">Sashimis, niguiris, uramakis e joes quantas vezes quiser — e ainda pode pedir um temaki à parte.</p>
              </div>
            </div>

            <div className="degust-step">
              <div className="degust-step-photo">
                <span className="degust-step-num">03</span>
                <Image src="/fotos/entradas/shitake.jpg" alt="Pratos quentes da cozinha no Menu Degustação Imaginum Sushi" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 50vw, 20vw" />
              </div>
              <div className="degust-step-body">
                <p className="degust-step-title">Mais da cozinha</p>
                <p className="degust-step-desc">Peça yakissoba, grelhados, tempura, guiozas, arroz e outros pratos quentes sob demanda.</p>
              </div>
            </div>

            <div className="degust-step">
              <div className="degust-step-photo">
                <span className="degust-step-num">04</span>
                <Image src="/fotos/sobremesas/harumaki-nutella.jpg" alt="Sobremesas do Menu Degustação Imaginum Sushi" fill style={{objectFit:'cover'}} sizes="(max-width:900px) 100vw, 20vw" />
              </div>
              <div className="degust-step-body">
                <p className="degust-step-title">Doces</p>
                <p className="degust-step-desc">Uramaki Romeu e Julieta, harumaki de Nutella, hot banana e mais pra fechar com chave de ouro.</p>
              </div>
            </div>
          </div>

          <div className="degust-grid">
            <div className="degust-item">
              <p className="degust-label" style={{color:'var(--gold)'}}>Almoço</p>
              <p className="degust-period">Seg–Sex<br/><span style={{fontSize:'0.72rem',opacity:0.6}}>exceto feriados</span></p>
              <p className="degust-price">189<span style={{fontSize:'1.4rem'}}>,90</span></p>
              <p className="degust-per">por pessoa</p>
            </div>
            <div className="degust-item">
              <p className="degust-label" style={{color:'#3c64b4'}}>Jantar</p>
              <p className="degust-period">Seg–Qui<br/><span style={{fontSize:'0.72rem',opacity:0.6}}>exceto feriados</span></p>
              <p className="degust-price">209<span style={{fontSize:'1.4rem'}}>,90</span></p>
              <p className="degust-per">por pessoa</p>
            </div>
            <div className="degust-item">
              <p className="degust-label" style={{color:'var(--orange)'}}>Sex, Sáb e Feriados</p>
              <p className="degust-period">Almoço e Jantar</p>
              <p className="degust-price">219<span style={{fontSize:'1.4rem'}}>,90</span></p>
              <p className="degust-per">por pessoa</p>
            </div>
          </div>
          <div style={{marginTop:'2rem',display:'flex',gap:'0.75rem',justifyContent:'center',flexWrap:'wrap'}}>
            <Link href="/reservas" className="btn btn-mesa-gold">
              Reservar uma mesa
            </Link>
            <a href="https://wa.me/554130823093" target="_blank" rel="noopener noreferrer" className="btn btn-green">
              Falar com a gente 📲
            </a>
          </div>
        </div>
      </section>

      <div className="wave-bar" />

      {/* FAQ */}
      <FAQ />

      <div className="wave-bar" />

      {/* LOCALIZAÇÃO */}
      <section className="section">
        <div className="container">
          <div className="local-grid">
            <div>
              <p className="tag-pill">Como nos encontrar</p>
              <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,4vw,3rem)',fontWeight:300,color:'var(--white)',lineHeight:1.15,marginBottom:'2.5rem'}}>
                Venha nos visitar<br /><em style={{fontStyle:'italic',color:'var(--gold)'}}>em Curitiba</em>
              </h2>
              <div>
                <div className="local-row">
                  <span className="local-row-icon">📍</span>
                  <div><h3>Endereço</h3><p>Rua Tabajaras, 714 — Vila Izabel<br/>Curitiba/PR</p></div>
                </div>
                <div className="local-row">
                  <span className="local-row-icon">🕐</span>
                  <div><h3>Horários</h3><p>Seg–Sáb: 11h30–23h30<br/>Domingo: Fechado</p></div>
                </div>
                <div className="local-row">
                  <span className="local-row-icon">📞</span>
                  <div><h3>Contato</h3><p><a href="tel:+554130823093">(41) 3082-3093</a><br/><a href="https://wa.me/554130823093" target="_blank" rel="noopener noreferrer">WhatsApp</a></p></div>
                </div>
                <div className="local-row">
                  <span className="local-row-icon">💳</span>
                  <div><h3>Pagamento</h3><p>Dinheiro · Pix · Cartão de crédito e débito</p></div>
                </div>
              </div>
              <div style={{display:'flex',gap:'0.75rem',marginTop:'2rem',flexWrap:'wrap'}}>
                <a href="https://maps.google.com/?q=Imaginum+Sushi+Curitiba" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Ver no Maps</a>
                <Link href="/reservas" className="btn btn-mesa-gold">Reservar uma mesa</Link>
                <a href="https://wa.me/554130823093" target="_blank" rel="noopener noreferrer" className="btn btn-green">Falar com a gente 📲</a>
              </div>
            </div>
            <div>
              <div className="map-box">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.3!2d-49.2980921!3d-25.4607873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce37669e40535%3A0x87c2a0f7d87ae793!2sImaginum+Sushi!5e0!3m2!1spt-BR!2sbr!4v1"
                  width="100%"
                  height="100%"
                  style={{border:0,borderRadius:2}}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Imaginum Sushi — Rua Tabajaras 714, Vila Izabel, Curitiba"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
