import './Tension.css';

function Tension() {
  const statements = [
    "Students consume more than they create.",
    "Ideas are everywhere. Execution is rare.",
    "Watching is easy. Building is not.",
    "That changes now."
  ];

  return (
    <section id="vision" className="tension">
      <div className="container">
        <div className="statements">
          {statements.map((statement, index) => (
            <p key={index} className="statement" style={{ animationDelay: `${index * 0.2}s` }}>
              {statement}
            </p>
          ))}
        </div>
        <p className="closing-line">
          We're building a culture where students move beyond assignments, challenge assumptions, and turn ambition into action.
        </p>
      </div>
    </section>
  );
}

export default Tension;
