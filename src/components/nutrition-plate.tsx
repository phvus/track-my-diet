type FoodPiece = {
  x: number
  y: number
  rx: number
  ry: number
  color: string
  highlight: string
  kind: 'greens' | 'rice' | 'protein' | 'vegetable'
}

const foodPieces: FoodPiece[] = [
  { x: 139, y: 180, rx: 29, ry: 16, color: '#7ca85f', highlight: '#bed692', kind: 'greens' },
  { x: 174, y: 169, rx: 27, ry: 17, color: '#efd5a0', highlight: '#fff0cc', kind: 'rice' },
  { x: 216, y: 168, rx: 29, ry: 18, color: '#c96f55', highlight: '#e9a28a', kind: 'protein' },
  { x: 239, y: 184, rx: 16, ry: 14, color: '#accb76', highlight: '#d9e8a9', kind: 'vegetable' },
  { x: 132, y: 196, rx: 24, ry: 12, color: '#83ad6f', highlight: '#c6dda2', kind: 'greens' },
  { x: 169, y: 194, rx: 28, ry: 15, color: '#efd5a0', highlight: '#fff0cc', kind: 'rice' },
  { x: 208, y: 193, rx: 29, ry: 16, color: '#c96f55', highlight: '#e9a28a', kind: 'protein' },
  { x: 238, y: 195, rx: 17, ry: 13, color: '#accb76', highlight: '#d9e8a9', kind: 'vegetable' },
  { x: 153, y: 155, rx: 23, ry: 12, color: '#7ca85f', highlight: '#bed692', kind: 'greens' },
  { x: 188, y: 155, rx: 23, ry: 13, color: '#efd5a0', highlight: '#fff0cc', kind: 'rice' },
  { x: 220, y: 154, rx: 21, ry: 13, color: '#c96f55', highlight: '#e9a28a', kind: 'protein' },
  { x: 184, y: 145, rx: 16, ry: 9, color: '#accb76', highlight: '#d9e8a9', kind: 'vegetable' },
]

const stackedBites = [
  { x: 165, y: 147, rx: 18, ry: 11, color: '#e6a04f' },
  { x: 195, y: 137, rx: 17, ry: 11, color: '#c96f55' },
  { x: 180, y: 127, rx: 15, ry: 10, color: '#83ad6f' },
]

const formatCalories = (value: number) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(value))

export function NutritionPlate({ calories, goal }: { calories: number; goal: number }) {
  const ratio = Math.max(0, calories / goal)
  const fill = Math.min(1, ratio)
  const pieceCount = fill * foodPieces.length
  const overflow = Math.min(0.6, Math.max(0, ratio - 1))
  const stackCount = overflow * stackedBites.length * 1.7
  const shownCalories = formatCalories(calories)

  return (
    <div className="nutrition-illustration">
      <svg
        viewBox="0 0 360 270"
        role="img"
        aria-label={`Plate showing ${shownCalories} calories consumed, ${Math.round(ratio * 100)} percent of the daily calorie goal`}
      >
        <title>Daily calorie plate</title>
        <desc>Food fills the plate toward the daily goal and stacks above the rim when intake goes over it.</desc>
        <ellipse cx="180" cy="224" rx="137" ry="25" fill="#e7efdf" />
        <path d="M76 221c-8-34-21-88-27-137" fill="none" stroke="#8ca879" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 114c-18-18-12-34 4-37 8 14 6 26-4 37Z" fill="#7da96f" />
        <path d="M54 137c19-18 36-14 39 2-13 9-27 8-39-2Z" fill="#a9c78f" />
        <path d="M284 222c17-44 35-99 49-149" fill="none" stroke="#8ca879" strokeWidth="3" strokeLinecap="round" />
        <path d="M331 83c-3-18 8-29 23-25-1 15-10 24-23 25Z" fill="#a7c58c" />
        <path d="M321 109c-17-11-17-25-5-34 12 9 15 20 5 34Z" fill="#80aa70" />

        <ellipse cx="180" cy="194" rx="112" ry="47" fill="#bdcfa7" />
        <ellipse cx="180" cy="185" rx="112" ry="47" fill="#f4f6e9" stroke="#d4dfc5" strokeWidth="2" />
        <ellipse cx="180" cy="185" rx="96" ry="36" fill="none" stroke="#dce6d0" strokeWidth="2" />

        <g>
          {foodPieces.map((piece, index) => {
            const opacity = Math.max(0, Math.min(1, pieceCount - index))
            if (!opacity) return null
            const servingScale = 0.82 + fill * 0.18
            return (
              <g key={`${piece.x}-${piece.y}`} opacity={opacity} className="plate-food-piece">
                <PlateFood piece={piece} scale={servingScale} />
              </g>
            )
          })}
        </g>

        {stackedBites.map((bite, index) => {
          const opacity = Math.max(0, Math.min(1, stackCount - index))
          if (!opacity) return null
          const lift = overflow * 38
          return (
            <g key={bite.y} opacity={opacity} className="plate-overflow-bite">
              <ellipse cx={bite.x} cy={bite.y - lift} rx={bite.rx} ry={bite.ry} fill={bite.color} />
              <path
                d={`M${bite.x - bite.rx * 0.45} ${bite.y - lift}q${bite.rx * 0.4} -${bite.ry * 0.7} ${bite.rx * 0.8} 0`}
                fill="none"
                stroke="#f4d9a6"
                strokeOpacity=".75"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )
        })}

      </svg>
      <span className="illustration-caption"><strong>{shownCalories} kcal</strong><small>on your plate</small></span>
    </div>
  )
}

function PlateFood({ piece, scale }: { piece: FoodPiece; scale: number }) {
  const rx = piece.rx * scale
  const ry = piece.ry * scale
  if (piece.kind === 'greens') {
    return (
      <>
        <path d={`M${piece.x-rx} ${piece.y}C${piece.x-rx*.7} ${piece.y-ry*1.35} ${piece.x+rx*.48} ${piece.y-ry*1.15} ${piece.x+rx} ${piece.y}C${piece.x+rx*.48} ${piece.y+ry*1.15} ${piece.x-rx*.58} ${piece.y+ry*.9} ${piece.x-rx} ${piece.y}Z`} fill={piece.color} />
        <path d={`M${piece.x-rx*.62} ${piece.y+ry*.28}Q${piece.x} ${piece.y-ry*.45} ${piece.x+rx*.67} ${piece.y-ry*.5}`} fill="none" stroke={piece.highlight} strokeWidth="2" strokeLinecap="round" />
      </>
    )
  }
  if (piece.kind === 'rice') {
    return (
      <>
        <path d={`M${piece.x-rx} ${piece.y+ry*.32}Q${piece.x-rx*.92} ${piece.y-ry*.45} ${piece.x} ${piece.y-ry}Q${piece.x+rx*.91} ${piece.y-ry*.55} ${piece.x+rx} ${piece.y+ry*.32}Q${piece.x} ${piece.y+ry} ${piece.x-rx} ${piece.y+ry*.32}Z`} fill={piece.color} />
        <path d={`M${piece.x-rx*.48} ${piece.y-ry*.22}q${rx*.22} -${ry*.32} ${rx*.46} 0m${-rx*.1} ${ry*.62}q${rx*.2} -${ry*.28} ${rx*.42} 0`} fill="none" stroke={piece.highlight} strokeWidth="2" strokeLinecap="round" />
      </>
    )
  }
  if (piece.kind === 'protein') {
    return (
      <>
        <path d={`M${piece.x-rx} ${piece.y-ry*.12}Q${piece.x-rx*.72} ${piece.y-ry} ${piece.x+rx*.05} ${piece.y-ry*.78}Q${piece.x+rx} ${piece.y-ry*.75} ${piece.x+rx} ${piece.y+ry*.04}Q${piece.x+rx*.45} ${piece.y+ry} ${piece.x-rx*.48} ${piece.y+ry*.7}Q${piece.x-rx*1.05} ${piece.y+ry*.46} ${piece.x-rx} ${piece.y-ry*.12}Z`} fill={piece.color} />
        <path d={`M${piece.x-rx*.28} ${piece.y-ry*.38}l${rx*.22} ${ry*.32}m${rx*.25} ${-ry*.42}l${rx*.2} ${ry*.3}`} fill="none" stroke={piece.highlight} strokeWidth="2" strokeLinecap="round" />
      </>
    )
  }
  return (
    <>
      <ellipse cx={piece.x} cy={piece.y} rx={rx} ry={ry*.78} fill={piece.color} />
      <path d={`M${piece.x-rx*.58} ${piece.y}q${rx*.58} -${ry*.55} ${rx*1.16} 0m-${rx*.58} -${ry*.42}v${ry*1.18}`} fill="none" stroke={piece.highlight} strokeWidth="2" strokeLinecap="round" />
    </>
  )
}
