import './Identity.css';

function Identity() {
  const points = [
    "Tired of scrolling.",
    "Ready to build.",
    "Ideas spark action.",
    "Thoughts become prototypes.",
    "Energy becomes execution.",
    "You create the future."
  ];

  return (
    <section id="builders" className="identity">
      <div className="container">
        <h2 className="identity-headline">For the ones who feel it.</h2>
        <div className="points-grid">
          {points.map((point, index) => (
            <div key={index} className="point-card">
              <p>{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Identity;
