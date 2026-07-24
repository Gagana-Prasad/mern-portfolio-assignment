import { Link } from "react-router-dom";
import profileImage from "../assets/profile.png";
import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";
function Home() {
  return (
    <section className="home-page">
      <div className="home-content">
        <p className="home-eyebrow">HELLO, I'M</p>

        <h1>
          Gagana <span>Prasad</span>
        </h1>

        <h2>
          Undergraduate at the University of Sri Jayewardenepura
        </h2>

        <p className="home-description">
          I am an undergraduate pursuing a degree in Physical Science and
          Information Systems. I have a strong interest in UI/UX design, web
          development and graphic design. I enjoy creating modern, responsive
          and user-friendly digital experiences.
        </p>

       <div className="home-actions">
  <Link to="/projects" className="primary-button">
    View Projects
  </Link>

  <Link to="/about" className="outline-button">
    About Me
  </Link>
</div>

<div className="social-links">
  <a href="https://www.instagram.com/gagan_a.prsd?igsh=OXZpeDdwNjBiOGdx" target="_blank" rel="noreferrer">
    <FaInstagram />
    <span>Instagram</span>
  </a>

  <a href="https://www.linkedin.com/in/gagana-prasad-565ba6266?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
    <FaLinkedin />
    <span>LinkedIn</span>
  </a>

  <a href="https://www.facebook.com/share/14feWD1G5MT/" target="_blank" rel="noreferrer">
    <FaFacebook />
    <span>Facebook</span>
  </a>
</div>
      </div>

     <div className="profile-wrapper">
  <div className="profile-glow"></div>

  <div className="availability-badge">
    <span className="availability-dot"></span>
    Available for Internship
  </div>

  <div className="profile-card">
    <img src={profileImage} alt="Gagana Prasad" />
  </div>
</div>
    </section>
  );
}

export default Home;