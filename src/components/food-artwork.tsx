type FoodArtworkProps = { foodId: string }

export function FoodArtwork({ foodId }: FoodArtworkProps) {
  return (
    <span className={`food-art food-art-${foodId}`} aria-hidden="true">
      <svg viewBox="0 0 64 48" focusable="false">
        {(foodId === 'pho' || foodId === 'bun-bo') && <>
          <ellipse cx="32" cy="36" rx="23" ry="5" fill="#d3ddc4" />
          <path d="M10 22h44l-5 14c-2 5-32 5-34 0L10 22Z" fill="#eee4cf" stroke="#d5c8ab" strokeWidth="1.5" />
          <ellipse cx="32" cy="22" rx="22" ry="7" fill="#f4d79d" stroke="#d5c8ab" strokeWidth="1.5" />
          <path d="M18 21q5-7 9 0t9 0t9 0" fill="none" stroke="#f9f0d8" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 18q3-5 7-2m8 3q4-5 8-1" fill="none" stroke="#c97558" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 15q-4-7 2-8q5 2 1 7m10 1q0-7 6-6q3 4-3 7" fill="#82a96c" />
        </>}
        {foodId === 'banh-mi' && <>
          <path d="M9 22q2-12 13-13h21q10 1 12 13L50 32q-2 5-8 5H20q-7 0-9-5Z" fill="#e6b56f" />
          <path d="M12 22q19-7 40 0l-2 5q-20-4-37 1Z" fill="#7ca85f" />
          <path d="M13 27q18-5 37 0l-2 6q-17-3-33 1Z" fill="#be6750" />
          <path d="M21 14q8-5 15-1m-9 6q8-4 16 0" fill="none" stroke="#f6d89c" strokeWidth="2" strokeLinecap="round" />
        </>}
        {(foodId === 'com-tam' || foodId === 'com-ga') && <>
          <ellipse cx="32" cy="34" rx="24" ry="7" fill="#d5dfc7" />
          <ellipse cx="32" cy="29" rx="24" ry="9" fill="#fbfaf2" stroke="#d4dec7" strokeWidth="1.5" />
          <path d="M13 28q3-10 13-9q9 0 10 9q-9 6-23 0Z" fill="#f0d7a5" />
          {foodId === 'com-tam' ? <path d="M35 25q4-9 13-5q5 4 0 11q-8 5-15-1Z" fill="#c96f55" /> : <path d="M36 23q8-8 14 1l-2 8q-8 4-14-2Z" fill="#e1a653" />}
          <path d="M39 23l8 7m-5-8-5 8" stroke="#f5d197" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="18" cy="31" r="2" fill="#82a96c" /><circle cx="22" cy="33" r="1.5" fill="#c96f55" />
        </>}
        {foodId === 'rice' && <>
          <path d="M12 24h40l-4 12q-2 4-16 4T16 36Z" fill="#e9e3d3" stroke="#d2cbb9" strokeWidth="1.5" />
          <ellipse cx="32" cy="24" rx="20" ry="7" fill="#fffdf4" stroke="#d2cbb9" strokeWidth="1.5" />
          <path d="M18 23q3-10 14-11q12 1 15 11q-13 6-29 0Z" fill="#f2dfb8" />
          <path d="M24 19q3-3 5 0m4-3q3-3 5 0m-6 5q3-3 6 0" fill="none" stroke="#fff5dd" strokeWidth="2" strokeLinecap="round" />
        </>}
        {foodId === 'egg' && <>
          <ellipse cx="32" cy="35" rx="19" ry="5" fill="#e2e9d7" />
          <path d="M32 9c-9 0-16 11-16 19a16 12 0 0 0 32 0c0-8-7-19-16-19Z" fill="#fffdf4" stroke="#ddd6c4" strokeWidth="1.5" />
          <circle cx="32" cy="27" r="8" fill="#e7ad56" />
          <circle cx="29" cy="24" r="2" fill="#f7d28c" />
        </>}
        {foodId === 'chicken' && <>
          <path d="M14 28q-2-10 9-14q11-3 21 4q8 7 1 15q-9 8-22 4q-8-2-9-9Z" fill="#cf7957" />
          <path d="M42 31q5 2 8 6m-3-6q5-1 7 2" fill="none" stroke="#e8d5b6" strokeWidth="4" strokeLinecap="round" />
          <path d="m22 20 6 6m4-9 6 7m-13 4 5 4" stroke="#edb47a" strokeWidth="2" strokeLinecap="round" />
        </>}
        {foodId === 'greens' && <>
          <path d="M15 34q-4-14 8-22q8 8 1 19q-4 5-9 3Z" fill="#80a965" />
          <path d="M27 36q-2-18 13-24q8 10-1 21q-5 5-12 3Z" fill="#a7c681" />
          <path d="M38 36q1-14 13-16q5 10-3 16q-5 3-10 0Z" fill="#71975a" />
          <path d="M18 32q4-9 10-14m2 17q3-10 10-18m2 18q3-6 8-10" fill="none" stroke="#d7e6bd" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="21" cy="14" r="2" fill="#e6a04f" />
        </>}
        {foodId === 'yogurt' && <>
          <path d="M18 15h28l-3 24H21Z" fill="#f0dfc8" stroke="#d5c4aa" strokeWidth="1.5" />
          <ellipse cx="32" cy="15" rx="14" ry="4" fill="#fffdf3" stroke="#d5c4aa" strokeWidth="1.5" />
          <path d="M21 27q11-5 23 0l-1 8H22Z" fill="#e9eee0" />
          <circle cx="27" cy="25" r="2.5" fill="#8fae74" /><circle cx="36" cy="23" r="2" fill="#c96f55" />
          <path d="m42 7-8 13" stroke="#9eaa96" strokeWidth="2" strokeLinecap="round" />
        </>}
        {foodId === 'coffee' && <>
          <path d="M20 11h24l-2 28H22Z" fill="#e8d8b8" stroke="#d1c2a5" strokeWidth="1.5" />
          <path d="M22 24h20l-1 13H23Z" fill="#9f6247" />
          <path d="M23 20h19l-1 5H22Z" fill="#efd59e" />
          <path d="M27 14h6v6h-6Zm9 1h5v5h-5Z" fill="#fff9e9" stroke="#e4d8be" strokeWidth="1" />
          <path d="M44 17q9-1 6 8q-2 4-7 3" fill="none" stroke="#d1c2a5" strokeWidth="2" />
        </>}
        {foodId === 'banana' && <>
          <path d="M13 27q17 14 38-8q2 16-12 23q-17 7-26-15Z" fill="#e8bf65" stroke="#d5a84f" strokeWidth="1.5" />
          <path d="M18 29q16 9 29-7" fill="none" stroke="#f6dfa0" strokeWidth="3" strokeLinecap="round" />
          <path d="m12 24 4 1m33-9 4 1" stroke="#79885c" strokeWidth="3" strokeLinecap="round" />
        </>}
      </svg>
    </span>
  )
}
