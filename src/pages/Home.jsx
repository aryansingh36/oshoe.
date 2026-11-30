import "../css/Home.css"
import backgroundVideo from "../assets/background.mp4"
import Services, { services } from "./Services"
import Gallery from "./Gallery"
import Footer from "../components/Footer"


const stats = [
  { value: "2020", label: "Established" },
  { value: "6", label: "Core Services" },
  { value: "3", label: "Clean Energy Sectors" },
  { value: "100%", label: "Client Satisfaction Goal" },
]



const team = [
  { name: "Santosh Pandey", role: "Civil Engineer" },
  { name: "Prasuna Maskey", role: "Environment Engineer" },
  { name: "Bijendra", role: "Hydro Project Manager" },
]

function Home() {
  return (
    <div className="home">

     
      <section className="hero-section">

       
        <video
          className="background-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>

        <div className="hero-content">
          <h1>Welcome to OSHOE</h1>
          <br />

          <p>
            Discover our services and explore what we have to offer.
          </p>

          <a href="#services" className="hero-button">
            Explore More
          </a>
        </div>

      </section>

      {/* STATS */}
      <section className="stats-section">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="section-inner about-grid">
          <div className="about-text">
            <span className="eyebrow">About Company</span>
            <h2 className="Heading2">We Provide Business Solutions</h2>
            <p>
              Oshoee Pvt. Ltd. is a group of professionals offering
              multi-disciplinary engineering consultancy, set up in 2020 to
              serve the country's development activities. Our work covers
              hydropower desk studies, repair and maintenance, solar PV
              design and development, electrical design with equipment EPC,
              portable biogas equipment, structural and architectural design,
              socio-economic and environmental studies, human resource
              development, and web and mobile software development.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h3>Smart Business Solutions!</h3>
              <p>
                A team of experienced personnel and young, energetic,
                skillful professionals with a wide range of expertise.
              </p>
            </div>
            <div className="about-card">
              <h3>Quality Product &amp; Best Service</h3>
              <p>
                We combine different talents to deliver smooth, on-time
                performance and complete client satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Services />

      {/* GALLERY */}
      <Gallery />
      

      {/* TEAM */}
      <section className="team-section" id="team">
        <div className="section-inner">
          <span className="eyebrow">Team</span>
          <h2 className="Heading2">Creative Minds</h2>
          <p className="section-sub">Meet the people who make awesome stuff</p>

          <div className="team-grid">
            {team.map((m) => (
              <div className="team-card" key={m.name}>
                <div className="avatar">
                  {m.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="connect-section" id="contact">
        <div className="section-inner connect-inner">
          <h2>Quick Connect</h2>
          <p>
            Need to get in touch with the team? We're all ears, you just have
            to share your email.
          </p>

          <form
            className="connect-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Email" required />
            <button type="submit" className="hero-button">Get Connected</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  )
}

export default Home
