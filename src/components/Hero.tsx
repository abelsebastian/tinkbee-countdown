import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import '@leenguyen/react-flip-clock-countdown/dist/index.css';
import './Hero.css';

function Hero({ onOpenModal }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="brand">
          <h1 className="brand-name">Tinkbee</h1>
          <p className="tagline">Where builders are made</p>
        </div>
        
        <div className="hero-content">
          <h2 className="headline">Something is Building.</h2>
          <p className="subheadline">Not another course. Not another community.</p>
          <p className="support-line">A shift in how students create.</p>
          
          <div className="countdown-wrapper">
            <FlipClockCountdown
              to={new Date('2026-03-07T00:00:00+05:30')}
              labels={['DAYS', 'HOURS', 'MINUTES', 'SECONDS']}
              labelStyle={{
                fontSize: 10,
                fontWeight: 500,
                textTransform: 'uppercase',
                color: '#FACC15',
              }}
              digitBlockStyle={{
                width: 40,
                height: 60,
                fontSize: 30,
                background: '#1a1a1a',
                color: '#ffffff',
              }}
              dividerStyle={{ color: '#FACC15', height: 1 }}
              separatorStyle={{ color: '#FACC15', size: '6px' }}
              duration={0.5}
            />
          </div>

          <button className="btn-primary" onClick={onOpenModal}>
            Request Early Access
          </button>
          <p className="microcopy">Early builders get priority access.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
