import { useId, useState } from 'react';
import styles from './Boat.module.css';

/** The boat itself; drawn a second time, upside down, as its reflection. */
function BoatShape({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sail`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f8ff" />
          <stop offset="1" stopColor="#7f9cd6" />
        </linearGradient>
        <linearGradient id={`${id}-hull`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a5f94" />
          <stop offset="0.35" stopColor="#1b2850" />
          <stop offset="1" stopColor="#070c1d" />
        </linearGradient>
      </defs>
      <path d="M62 8V92" stroke="#93a9da" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M59 14C57 42 44 66 22 82C36 85 50 84 59 82Z" fill={`url(#${id}-sail)`} opacity="0.86" />
      <path d="M65 10C84 30 94 56 96 80C86 84 74 84 65 82Z" fill={`url(#${id}-sail)`} />
      <path d="M65 34C77 38 86 42 90 50M65 58C78 60 88 62 95 68" stroke="#5f7dbd" strokeWidth="0.8" fill="none" opacity="0.7" />
      <path d="M62 8l13 4-13 4z" fill="#a8c5ff" />
      <path d="M10 91C36 96 84 96 112 88C108 104 98 113 86 114H34C22 112 14 103 10 91Z" fill={`url(#${id}-hull)`} />
      <path d="M10 91C36 96 84 96 112 88" stroke="#c8daff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M17 100C42 104 82 104 107 98" stroke="#5f7dbd" strokeWidth="0.8" fill="none" opacity="0.6" />
      <path d="M103 90V76H108" stroke="#93a9da" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle className={styles.lantern} cx="108" cy="80" r="3.6" />
    </>
  );
}

const LAST_STOP = 4; // the stops are placed in Boat.module.css

/** A small boat on the horizon. Each press sails it a little further; at the last stop it turns back. */
export default function Boat() {
  const [{ stop, homeward, sailed }, setTrip] = useState({ stop: 0, homeward: false, sailed: false });
  const id = useId().replace(/:/g, '');

  const sail = () =>
    setTrip((trip) => {
      const back = trip.homeward ? trip.stop > 0 : trip.stop === LAST_STOP;
      return { stop: trip.stop + (back ? -1 : 1), homeward: back, sailed: true };
    });

  return (
    <div className={styles.sea}>
      <div className={styles.boat} data-stop={stop} data-lit={sailed} data-homeward={homeward}>
        <button type="button" className={styles.button} onClick={sail} aria-label="Sail the boat">
          <svg className={styles.reflection} viewBox="0 0 120 116" aria-hidden="true">
            <BoatShape id={`${id}r`} />
          </svg>
          <svg className={styles.shape} viewBox="0 0 120 116" aria-hidden="true">
            <BoatShape id={id} />
          </svg>
        </button>
        {!sailed && (
          <span className={styles.hint} aria-hidden="true">
            Set sail
          </span>
        )}
      </div>
    </div>
  );
}
