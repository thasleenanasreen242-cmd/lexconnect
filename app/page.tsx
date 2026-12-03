const locations = [
  { name: "Malappuram", detail: "Advocate information across Malappuram" },
  { name: "Manjeri", detail: "Explore local legal professionals in Manjeri" },
  { name: "Kozhikode", detail: "Browse advocate information in Kozhikode" },
];
const areas = ["Civil Law", "Criminal Law", "Family Law", "Property & Land", "Consumer Protection", "Motor Accident Claims", "Labour & Employment", "Corporate & Business", "Cyber Law", "Documentation", "Banking & Financial", "Constitutional Law"];
export default function Home() {
  return <>
    <header className="site-header"><div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <a className="brand" href="#"><span className="brand-mark">L</span>LexConnect</a>
      <nav className="nav"><a href="#locations">Locations</a><a href="#areas">Practice areas</a><a href="#how">How it works</a><a href="#about">About</a></nav>
      <a className="btn btn-outline" href="mailto:hello@lexconnect.in">Get in touch</a>
    </div></header>
    <main>
      <section className="hero"><div className="container hero-grid">
        <div><div className="eyebrow">Local legal information platform</div><h1>Legal assistance, made more accessible.</h1>
          <p>Discover advocate information by location and area of practice. LexConnect is being built to make it easier to find relevant legal information across Malappuram, Manjeri and Kozhikode.</p>
          <div className="search-panel"><select aria-label="Choose location" defaultValue=""><option value="" disabled>Choose your location</option>{locations.map(x=><option key={x.name}>{x.name}</option>)}</select><a className="btn btn-primary" href="#locations">Explore locations</a></div>
          <div className="trust-line"><span>Location-focused discovery</span><span>Clear professional information</span><span>English & Malayalam roadmap</span></div>
        </div>
        <aside className="hero-card"><div className="eyebrow" style={{color:"#d8bd8b"}}>A clearer starting point</div><h3>Find the right legal information, closer to home.</h3><p>Explore local areas, understand practice categories and review advocate details when profiles become available.</p><div style={{marginTop:32,borderTop:"1px solid #ffffff26",paddingTop:17,fontSize:12,color:"#d7dee6"}}>MALAPPURAM · MANJERI · KOZHIKODE</div></aside>
      </div></section>
      <section className="section" id="locations"><div className="container"><div className="section-head"><div><div className="eyebrow">Explore by location</div><h2>Legal information around you</h2><p className="section-sub">Start with your district or nearby town. Location pages will organise publicly shareable professional information in one place.</p></div></div>
        <div className="grid-3">{locations.map(x=><a className="location-card" href="#areas" key={x.name}><div><strong>{x.name}</strong><p className="section-sub">{x.detail}</p></div><span>Explore location →</span></a>)}</div>
      </div></section>
      <section className="section" id="areas" style={{background:"#fafbfc"}}><div className="container"><div className="section-head"><div><div className="eyebrow">Practice categories</div><h2>Browse by area of law</h2><p className="section-sub">Choose a broad legal category to understand the type of work an advocate may practise.</p></div></div>
        <div className="grid-3">{areas.map((x,i)=><div className="area-card" key={x}><div className="area-icon">{String(i+1).padStart(2,"0")}</div><strong>{x}</strong></div>)}</div>
      </div></section>
      <section className="section" id="how"><div className="container"><div className="section-head"><div><div className="eyebrow">Simple by design</div><h2>How LexConnect will work</h2></div></div>
        <div className="steps"><div className="step-card"><div className="step-no">01</div><h3>Explore</h3><p>Choose your location and browse relevant legal practice categories.</p></div><div className="step-card"><div className="step-no">02</div><h3>Review information</h3><p>Read professional details and verification status where publication is permitted.</p></div><div className="step-card"><div className="step-no">03</div><h3>Make an enquiry</h3><p>Future consultation requests will be subject to advocate participation and applicable professional rules.</p></div></div>
      </div></section>
      <section className="container" id="about"><div className="cta"><div><h2>Building a more accessible legal directory.</h2><p>LexConnect is in its early development phase. Advocate profiles will appear only after the required checks and permissions.</p></div><a className="btn" style={{background:"#fff",color:"#14243a"}} href="mailto:hello@lexconnect.in">Contact the team</a></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-grid"><div><a className="brand" style={{color:"#fff"}} href="#"><span className="brand-mark" style={{background:"#702c3b"}}>L</span>LexConnect</a><p>Connecting people with clear, local legal information.</p></div><div><strong>Explore</strong><p><a href="#locations">Locations</a><br/><a href="#areas">Practice areas</a><br/><a href="#how">How it works</a></p></div><div><strong>Information</strong><p><a href="#about">About LexConnect</a><br/><a href="mailto:hello@lexconnect.in">Contact</a></p></div></div><div className="footer-bottom">© {new Date().getFullYear()} LexConnect. Informational platform; not a law firm and does not provide legal advice.</div></div></footer>
  </>;
}