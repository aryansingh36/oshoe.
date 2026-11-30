import "../css/Home.css"

// Exported so other components (like the Home footer) can reuse the same list
export const services = [
  {
    image: "https://i.pinimg.com/1200x/56/45/cc/5645cc38b19d4bd7764746aa28bef028.jpg",
    title: "Solar",
    text: "Solar PV power plants, rooftop and agri-pump systems, designed and developed by an experienced team to meet growing energy demand.",
    major: true,
  },
  {
    image: "https://i.pinimg.com/1200x/e0/4b/9c/e04b9c0d9e7f1e0309ef86fcf2e7c338.jpg",
    title: "Hydro Power",
    text: "Detailed desk studies and evaluation of hydropower resources based on hydraulic head and volumetric flow rate.",
    major: true,
  },
  {
    image: "https://i.pinimg.com/1200x/4c/c9/af/4cc9afa0eb6777fe8690157a4c9d9327.jpg",
    title: "Bio Gas",
    text: "Portable biogas equipment EPC, turning agricultural waste and manure into clean, usable energy.",
    major: true,
  },
  {
    image: "https://i.pinimg.com/1200x/df/2c/09/df2c092c733a46fa88ddfcbe06fb73b7.jpg",
    title: "Software Solutions",
    text: "Website and mobile app design, development, testing and maintenance.",
  },
  {
    image: "https://i.pinimg.com/1200x/8f/80/f5/8f80f53e2d5a9d6103919cbb13fae2cd.jpg",
    title: "Constructions",
    text: "Homes, commercial buildings, educational institutions, bridges and renovation work.",
  },
  {
    image: "https://i.pinimg.com/1200x/04/56/68/04566800964a3e8d5d2a505beaf23f1b.jpg",
    title: "Electrical & Electronics",
    text: "Electrical design and development for industrial, home and office use, with equipment EPC.",
  },
]

function Services() {
  return (
    <div className="home">
    <section className="services-section" id="services">
      <div className="section-inner">
        <span className="eyebrow">Services</span>
        <h2 className="Heading2">Our Services</h2>

        <div className="services-grid">
          {services.map((s) => (
            <article className="service-card" key={s.title} tabIndex={0}>
              <div className="flip-inner">

                {/* FRONT: image + title */}
                <div className="flip-front">
                  <img
                    className="service-image"
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = "none" }}
                  />
                  <h3 className="flip-title">{s.title}</h3>
                </div>

                {/* BACK: text (shown on hover) */}
                <div className="flip-back">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#contact" className="service-link">Learn more →</a>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </div>
  )
}

export default Services
