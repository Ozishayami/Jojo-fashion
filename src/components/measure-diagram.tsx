// Front-view figure with numbered measurement lines. Numbers match MEASURES order.

function Badge({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10" className="fill-black" />
      <text x={x} y={y + 3.5} textAnchor="middle" className="fill-white text-[10px] font-semibold">
        {n}
      </text>
    </g>
  );
}

export function MeasureDiagram({ className = "" }: { className?: string }) {
  const line = "stroke-black";
  return (
    <svg viewBox="0 0 300 600" role="img" aria-labelledby="diagram-title" className={className}>
      <title id="diagram-title">Where to take each suit measurement</title>

      {/* Figure */}
      <g className="fill-neutral-100 stroke-neutral-400" strokeWidth="1.5" strokeLinejoin="round">
        <circle cx="150" cy="50" r="27" />
        <path d="M140 76 L140 96 L160 96 L160 76" />
        {/* torso */}
        <path d="M100 102 Q150 92 200 102 L208 160 Q196 200 192 236 Q205 268 212 302 L88 302 Q95 268 108 236 Q104 200 92 160 Z" />
        {/* arms */}
        <path d="M100 102 Q86 108 84 130 L70 330 L82 334 L102 168 Z" />
        <path d="M200 102 Q214 108 216 130 L230 330 L218 334 L198 168 Z" />
        {/* legs */}
        <path d="M88 302 L148 302 L146 330 L138 562 L114 562 Z" />
        <path d="M212 302 L152 302 L154 330 L162 562 L186 562 Z" />
      </g>

      <g strokeWidth="1.5" fill="none" strokeDasharray="4 3">
        {/* 1 bust, 2 waist, 3 hips */}
        <path className={line} d="M92 160 Q150 172 208 160" />
        <path className={line} d="M108 236 Q150 246 192 236" />
        <path className={line} d="M88 300 Q150 312 212 300" />
        {/* 4 shoulder */}
        <path className={line} d="M100 104 L200 104" />
        {/* 5 sleeve (outside right arm) */}
        <path className={line} d="M206 100 L242 330" />
        {/* 6 upper arm */}
        <path className={line} d="M84 160 L104 164" />
        {/* 7 back length (nape → waist) */}
        <path className={line} d="M150 96 L150 238" />
        {/* 8 jacket length */}
        <path className={line} d="M50 96 L50 330" />
        {/* 9 thigh */}
        <path className={line} d="M96 344 L146 344" />
        {/* 10 inseam */}
        <path className={line} d="M146 332 L134 560" />
        {/* 11 trouser length */}
        <path className={line} d="M262 238 L262 580" />
        {/* 12 skirt length */}
        <path className={line} d="M30 238 L30 440" />
      </g>
      {/* end ticks */}
      <g className="stroke-black" strokeWidth="1.5">
        <path d="M44 96 L56 96 M44 330 L56 330" />
        <path d="M256 238 L268 238 M256 580 L268 580" />
        <path d="M24 238 L36 238 M24 440 L36 440" />
        <path d="M144 96 L156 96 M144 238 L156 238" />
      </g>

      <Badge n={1} x={222} y={160} />
      <Badge n={2} x={206} y={236} />
      <Badge n={3} x={226} y={300} />
      <Badge n={4} x={180} y={104} />
      <Badge n={5} x={228} y={240} />
      <Badge n={6} x={70} y={160} />
      <Badge n={7} x={150} y={180} />
      <Badge n={8} x={50} y={212} />
      <Badge n={9} x={82} y={344} />
      <Badge n={10} x={154} y={450} />
      <Badge n={11} x={262} y={420} />
      <Badge n={12} x={30} y={350} />
    </svg>
  );
}
