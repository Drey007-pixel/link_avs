import "./App.css";
import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";
import logo from "./assets/logo.png";
import whatsappImg from "./assets/whatsapp.png";
import fundo from "./assets/fundo.jpg";
import { Link } from "react-router-dom";

function App() {
  const links = [
   {
  id: 1,
  title: "Fale com nossa equipe!",
  image: whatsappImg,
  alt: "WhatsApp",
  url: "https://wa.me/5519996517424",
  large: true,
},
    {
      id: 2,
      title: "Instagram",
      icon: <FaInstagram />,
      url: "https://www.instagram.com/avsmarketingeperformance/",
    },
    {
      id: 3,
      title: "Facebook",
      icon: <FaFacebookF />,
      url: "https://www.facebook.com/people/AVS-Marketing-Performance/61583770798579/?ref=PROFILE_EDIT_xav_ig_profile_page_web#",
    },
    {
      id: 4,
      title: "TikTok",
      icon: <FaTiktok />,
      url: "https://www.tiktok.com/@avsmarketingeperformance",
    },
  ];

  return (
    <div className="app">
      <div className="background-overlay"></div>

      <main className="container">
        <div className="profile">
          <div className="logo-wrapper">
           <img
          src={logo}
            alt="AVS Marketing & Performance"
            className="logo"
                />
          </div>

          <h1 className="profile-title">avsmarketing&amp;performance</h1>

          <div className="profile-description">
            <p>•Gestão estratégica de Instagram</p>
            <p>•Criação de conteúdo profissional</p>
            <p>•Posicionamento digital</p>
            <p>•Tráfego Pago</p>
          </div>

          <div className="social-icons">
            <a href="https://www.instagram.com/avsmarketingeperformance/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://wa.me/5519996517424" target="_blank" rel="noreferrer">
              <FaWhatsapp />
            </a>
            <a href="https://www.facebook.com/people/AVS-Marketing-Performance/61583770798579/?ref=PROFILE_EDIT_xav_ig_profile_page_web#" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
          </div>
        </div>
        <Link to="/portfolio" className="portfolio-button-avs">
   Portfólio AVS
</Link>
        
        <section className="links-section">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`link-card ${link.large ? "large-card" : ""}`}
            >
              {link.large ? (
                <>
                  <div className="large-image-box">
                    <img src={link.image} alt={link.alt} className="large-image" />
                  </div>
                  <span className="large-title">{link.title}</span>
                </>
              ) : (
                <>
                  <div className="link-icon">{link.icon}</div>
                  <span className="link-title">{link.title}</span>
                  <span className="dots">⋮</span>
                </>
              )}
            </a>
          ))}
        </section>

        <footer className="footer">
          <p>Cookie Preferences • Report • Privacy</p>
        </footer>
      </main>
    </div>
  );
}

export default App;

