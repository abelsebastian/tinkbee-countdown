import './Mystery.css';

function Mystery() {
  return (
    <section id="features" className="mystery">
      <div className="container">
        <h2 className="mystery-headline">14 days. 20 people. One room.</h2>
        
        <div className="mystery-intro">
          <p>Not a class. Not a webinar.</p>
          <p className="emphasis">An experience.</p>
        </div>

        <div className="mystery-lines">
          <div className="mystery-line">
            <span className="line-number">01</span>
            <p>Deadlines you can't ignore.</p>
          </div>
          <div className="mystery-line">
            <span className="line-number">02</span>
            <p>Decisions you can't escape.</p>
          </div>
          <div className="mystery-line">
            <span className="line-number">03</span>
            <p>Pressure that pushes you.</p>
          </div>
          <div className="mystery-line">
            <span className="line-number">04</span>
            <p>Results you can't fake.</p>
          </div>
        </div>

        <div className="mystery-transformation">
          <p className="walk-in">Walk in as a student.</p>
          <p className="walk-out">Walk out as a builder.</p>
        </div>

        <div className="mystery-qualifier">
          <p className="just-this">This is for you if:</p>
          <ul className="qualifier-list">
            <li>You've had ideas collecting dust</li>
            <li>You're done saying "someday"</li>
            <li>You're ready to execute</li>
          </ul>
        </div>

        <p className="mystery-closing">Applications open soon.</p>
      </div>
    </section>
  );
}

export default Mystery;
