import { tickerItems } from '../data/portfolio';

function TickerGroup({ hidden = false }) {
  return (
    <div className="marquee__group" aria-hidden={hidden ? 'true' : undefined}>
      {tickerItems.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Core security capabilities">
      <div className="marquee__track">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  );
}
