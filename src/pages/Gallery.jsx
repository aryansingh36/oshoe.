import "../css/Gallery.css"

export const gallery = [
  { title: "Solar",       image: "https://i.pinimg.com/736x/0c/4e/f6/0c4ef695d35770840e47ba2219d6f46c.jpg" },
  { title: "Hydro Power", image: "https://i.pinimg.com/1200x/76/00/3b/76003b1b6d3cd8936b6dc2f945ecf7fc.jpg" },
  { title: "Bio Gas",     image: "https://i.pinimg.com/736x/87/85/d7/8785d74461964e409173263b31b79a59.jpg" },
  { title: "Electricity", image: "https://i.pinimg.com/736x/b9/0e/08/b90e0852124129b8fcd5f49edd22a2d3.jpg" },
  { title: "Software",    image: "https://i.pinimg.com/736x/23/9c/1b/239c1bb06ab886195ddeb3e6a52a6db5.jpg" },
  { title: "Constructions", image: "https://i.pinimg.com/1200x/f1/85/8a/f1858a4ad89632eac71c3ed7accb92f3.jpg" },
]

function Gallery() {
  return (
    <div className="home">
      <section className="gallery-section" id="gallery">
        <div className="section-inner">
          <span className="eyebrow">Works</span>
          <h2 className="Heading2">Gallery</h2>

          <div className="gallery-grid">
            {gallery.map((g) => (
              <div className="gallery-item" key={g.title}>
                <img
                  className="gallery-image"
                  src={g.image}
                  alt={g.title}
                  loading="lazy"
                />
                <span className="gallery-caption">{g.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery