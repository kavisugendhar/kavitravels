export default function RouteLine({ ico = '🚗' }) {
  return (
    <div className="rt-line">
      <div className="track">
        <span className="dot start"></span>
        <span className="dot end"></span>
        <span className="car">{ico}</span>
      </div>
    </div>
  );
}
