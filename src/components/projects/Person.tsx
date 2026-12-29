/* The drawn faces from the Automation app. The same name always gives the same person. */
const SKIN = ['#f6d3b8', '#eabf9c', '#d9a27a', '#bd8157', '#96603d', '#6f4329'];
const HAIR = ['#1d1a1a', '#3a2620', '#6b4226', '#a4632f', '#8c8f94', '#23283a'];
const WEAR = ['#0b7a4b', '#2f5fa8', '#7a4fc0', '#c25a1e', '#b53a72', '#157c88', '#3d4650'];
const BACK = ['#d8efe2', '#dce8fa', '#e9e0fb', '#fde6d3', '#fadfeb', '#d8f0f2', '#f8ecc6'];
const BACKS = ['M24 60C16 22 40 12 51 13C68 14 84 26 77 62L74 82H27Z', 'M27 50C22 20 42 13 51 14C66 15 79 24 73 50Z', 'M26 58C18 20 42 12 51 13C67 14 82 24 75 58L70 66H31Z'];
const FRONTS = [
  'M29 44C28 24 42 18 53 19C66 20 73 30 71 45C66 41 62 35 60 30C52 37 40 40 29 44Z',
  'M29 41C27 23 40 16 52 17C65 18 74 27 71 42C69 36 66 32 62 30C52 33 40 31 34 32C31 35 30 38 29 41Z',
  'M29 45C27 27 38 18 50 18C64 18 73 28 71 45C68 36 60 31 50 31C40 31 32 36 29 45Z',
  'M30 40C28 30 33 19 44 20C48 14 60 15 63 21C71 23 73 32 70 40C68 35 65 33 62 33C55 35 45 35 38 32C34 33 32 36 30 40Z',
  'M28 47C27 27 41 17 50 18V27C42 29 32 35 28 47ZM72 47C73 27 59 17 50 18V27C58 29 68 35 72 47Z',
];


export function Person({ name }: { name: string }) {
  let seed = 7;
  for (const c of name) seed = (seed * 33 + c.codePointAt(0)!) >>> 0;
  const pick = <T,>(list: T[], turn: number): T => list[Math.floor(seed / 7 ** turn) % list.length]!;
  const [skin, hair, wear] = [pick(SKIN, 0), pick(HAIR, 1), pick(WEAR, 2)];
  const [glasses, beard] = [seed % 5 === 0, seed % 7 === 1];
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill={pick(BACK, 3)} />
      {!beard && <path d={pick(BACKS, 4)} fill={hair} />}
      <path d="M12 104C13 83 30 77 50 77C70 77 87 83 88 104Z" fill={wear} />
      <path d="M41 62H59V77C59 84 41 84 41 77Z" fill={skin} /><path d="M41 67C46 73 54 73 59 67V71C54 77 46 77 41 71Z" fill="#000" opacity="0.13" />
      <ellipse cx="29.5" cy="48" rx="4" ry="5.5" fill={skin} /><ellipse cx="70.5" cy="48" rx="4" ry="5.5" fill={skin} />
      <path d="M30 42C30 27 39 22 50 22C61 22 70 27 70 42V49C70 62 60 70 50 70C40 70 30 62 30 49Z" fill={skin} />
      {beard && <path d="M30 48C33 55 39 56 44 55H56C61 56 67 55 70 48C71 64 61 72 50 72C39 72 29 64 30 48Z" fill={hair} />}
      <path d={pick(FRONTS, 5)} fill={hair} />
      <circle cx="42" cy="48" r="2.3" fill="#1b1a1a" /><circle cx="58" cy="48" r="2.3" fill="#1b1a1a" />
      <path d="M38 42.5Q42 40.5 45.5 42.5M54.5 42.5Q58 40.5 62 42.5" fill="none" stroke={hair} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M50 49V54Q50 56 48 56" fill="none" stroke="#000" opacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M43.5 60.5Q50 66 56.5 60.5Z" fill="#fff" stroke="#7d3c34" strokeWidth="1" strokeLinejoin="round" />
      {glasses && <g fill="none" stroke="#2a2c30" strokeWidth="1.8"><rect x="34.5" y="43" width="14" height="11" rx="5" /><rect x="51.5" y="43" width="14" height="11" rx="5" /><path d="M48.5 47.5H51.5" /></g>}
    </svg>
  );
}
