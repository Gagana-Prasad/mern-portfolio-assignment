import profileImage from "../assets/profile.png";

function About() {
  return (
    <section className="about-page">
      <h1 className="about-heading">
        About <span>Me</span>
      </h1>

      <div className="about-image-wrapper">
        <div className="about-ring about-ring-one"></div>
        <div className="about-ring about-ring-two"></div>

        <div className="about-image-circle">
          <img src={profileImage} alt="Gagana Prasad" />
        </div>
      </div>

      <div className="about-content">
        <h2>UI/UX & Web Design Enthusiast</h2>

        <p>
          I am an undergraduate pursuing a degree in Physical Science and
          Information Systems at the University of Sri Jayewardenepura. I am
          passionate about UI/UX design, web development, and graphic design. I
          actively contribute to the IEEE Student Branch as the Editorial
          Committee Head and also volunteer in finance and event-related teams.
        </p>

        <a
          href="/Gagana-Prasad-CV.pdf"
          download
          className="primary-button"
        >
          Download CV
        </a>
      </div>

      <div className="about-contact-section">
        <div className="contact-card">
          <span>Email</span>
          <a href="mailto:gaganaprasad2020@gmail.com">
            gaganaprasad2020@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <span>Phone</span>
          <a href="tel:+94762784876">
            +94 76 278 4876
          </a>
        </div>

        <div className="contact-card">
          <span>GitHub</span>
          <a
            href="https://github.com/Gagana-Prasad"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Gagana-Prasad
          </a>
        </div>

        <div className="contact-card">
          <span>LinkedIn</span>
          <a
            href="https://www.linkedin.com/in/gagana-prasad-565ba6266?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            onClick={(event) => event.preventDefault()}
          >
            Add LinkedIn URL
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;