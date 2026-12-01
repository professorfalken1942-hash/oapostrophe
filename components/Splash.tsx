// Intro animation shown once per browser session: the ring draws, the comma drops in, the wordmark rises,
// then the curtain lifts. Pure CSS, server-rendered, never blocks clicks or keyboard focus, and skipped
// entirely for repeat views in the session and for people who prefer reduced motion.
const seenScript = `try{if(sessionStorage.getItem('oa-splash'))document.documentElement.classList.add('splash-seen');else sessionStorage.setItem('oa-splash','1')}catch(e){}`;

export default function Splash() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      <div className="splash" aria-hidden="true">
        <div className="splash-inner">
          <svg className="splash-mark" viewBox="0 0 100 100">
            <circle className="splash-ring" cx="50" cy="50" r="40" pathLength={1} />
            <g className="splash-comma">
              <path d="M50.5 34.5a8 8 0 0 1 8 8c0 9.6-6.4 18.6-15.2 24.4l-1.8-2.3c5.6-4.6 8.6-9.6 9.3-14.3a8 8 0 1 1-.3-15.8z" />
            </g>
          </svg>
          <p className="splash-word">
            {"oapostrophe".split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.95 + i * 0.035}s` }}>{ch}</span>
            ))}
          </p>
          <p className="splash-tag">Enterprise-quality design. Personal attention.</p>
        </div>
      </div>
    </>
  );
}
