// 'use client'

// import { useEffect, useState } from 'react'

// export default function ThemeToggle() {
//   const [isDark, setIsDark] = useState(false)

//   useEffect(() => {
//     const root = window.document.documentElement
//     if (isDark) {
//       root.classList.add('dark')
//     } else {
//       root.classList.remove('dark')
//     }
//   }, [isDark])

//   return (
//     <button
//       onClick={() => setIsDark(!isDark)}
//       className="text-xl transition"
//       aria-label="Toggle Theme"
//     >
//       {isDark ? '🌙' : '☀️'}
//     </button>
//   )
// }
