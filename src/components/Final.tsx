import './Final.css';

function Final({ onOpenModal }) {
  return (
    <section id="join" className="final">
      <div className="container">
        <h2 className="final-headline">The future won't be watched.</h2>
        <p className="final-subline">It will be built.</p>
        <button className="btn-primary" onClick={onOpenModal}>
          Join Early Builders
        </button>
      </div>
    </section>
  );
}

export default Final;
