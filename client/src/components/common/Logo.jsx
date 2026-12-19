import { Link } from 'react-router-dom';

export const Logo = ({ light = false, size = 'md', to = '/' }) => {
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-[15px]';

  const content = (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="10"
          fill={light ? 'rgba(255,255,255,0.06)' : '#0B192C'}
        />
        <rect
          x="5"
          y="5"
          width="54"
          height="54"
          rx="7"
          stroke="#C8A24D"
          strokeWidth="1.8"
        />
        <path
          d="M15 45L27 23L34 34L42 20L50 45H15Z"
          stroke="#C8A24D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 45V37H31V45"
          stroke="#FFFFFF"
          strokeWidth="1.8"
        />
        <circle cx="44" cy="16" r="2.2" fill="#C8A24D" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-[0.12em] ${titleSize} ${
            light ? 'text-white' : 'text-navy-900'
          }`}
        >
          UTTARAKHAND
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.28em] ${
            light ? 'text-gold-300' : 'text-gold-600'
          }`}
        >
          PROPERTIES · EST. 2005
        </span>
      </span>
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
};
