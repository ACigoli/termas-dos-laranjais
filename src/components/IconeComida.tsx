import type { ReactNode } from 'react'
import type { Vontade } from '../data/comida'

const D: Record<Vontade, ReactNode> = {
  refeicao: <><ellipse cx="50" cy="56" rx="44" ry="30" fill="#fff" /><ellipse cx="50" cy="54" rx="32" ry="20" fill="#dff1f8" /><path d="M24 54q12-18 26-6v18q-20 2-26-12Z" fill="#fff" /><path d="M50 62q14-20 28-8q-4 16-28 14Z" fill="#7a3f22" /><circle cx="62" cy="44" r="7" fill="#e23b3b" /><path d="M36 42q8-10 16-2q-8 6-16 2Z" fill="#2f9e4a" /></>,
  lanche: <><path d="M14 46C14 22 32 14 50 14S86 22 86 46Z" fill="#e59a3c" /><path d="M12 50q10 10 19 0t19 0 19 0 19 0v10H12Z" fill="#4bb85e" /><rect x="12" y="56" width="76" height="13" rx="6" fill="#7a3f22" /><path d="M16 56h60l-14 10Z" fill="#ffc233" /><path d="M14 72h72q0 16-14 16H28q-14 0-14-16Z" fill="#e59a3c" /><path d="M36 26h1M52 22h1M64 30h1" stroke="#fff3d6" strokeWidth="5" strokeLinecap="round" /></>,
  pizza: <><path d="M50 94L12 24Q50 4 88 24Z" fill="#ffc94f" /><path d="M12 24Q50 4 88 24" stroke="#cf7f33" strokeWidth="11" strokeLinecap="round" fill="none" /><circle cx="40" cy="38" r="8" fill="#d9352b" /><circle cx="62" cy="42" r="8" fill="#d9352b" /><circle cx="50" cy="64" r="7" fill="#d9352b" /><path d="M50 50q8-4 8 4q-8 4-8-4Z" fill="#2f9e4a" /></>,
  pastel: <><path d="M10 34q0-8 8-8h64q8 0 8 8v36q0 8-8 8H18q-8 0-8-8Z" fill="#eeb14c" /><path d="M20 36h60v32H20Z" fill="#f7cb74" /><path d="M14 30v44M86 30v44M18 30h64M18 74h64" stroke="#c98427" strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" /><path d="M34 50q8-8 16 0t16 0" stroke="#d99a3a" strokeWidth="4" fill="none" strokeLinecap="round" /></>,
  churrasco: <><path d="M12 88L90 10" stroke="#c9a26a" strokeWidth="5" strokeLinecap="round" /><g transform="rotate(-45 50 50)"><rect x="14" y="38" width="20" height="24" rx="7" fill="#7a3322" /><rect x="37" y="40" width="10" height="20" rx="4" fill="#2f9e4a" /><rect x="50" y="38" width="20" height="24" rx="7" fill="#8f3f28" /><rect x="73" y="40" width="10" height="20" rx="4" fill="#e23b3b" /></g></>,
  porcao: <><path d="M30 48L26 14M40 48V8M50 48V16M60 48L62 8M70 48L76 16" stroke="#ffc94f" strokeWidth="9" strokeLinecap="round" /><path d="M18 42Q50 56 82 42L74 90Q50 96 26 90Z" fill="#e23b3b" /><path d="M40 52l3 40M60 52l-3 40" stroke="#fff" strokeWidth="6" /></>,
  baiana: <><path d="M12 56C12 30 30 20 50 20S88 30 88 56S70 86 50 86S12 80 12 56Z" fill="#c8641e" /><path d="M14 50Q50 30 86 50Q80 66 50 66T14 50Z" fill="#ffd98a" /><path d="M28 50q8-10 16 0q-8 8-16 0ZM56 48q8-10 16 0q-8 8-16 0Z" fill="#ff9a7a" /><circle cx="50" cy="54" r="5" fill="#2f9e4a" /></>,
  sorvete: <><path d="M30 48H70L50 96Z" fill="#dd9a4a" /><path d="M36 56l22 20M64 56L42 76" stroke="#b87632" strokeWidth="3" /><circle cx="36" cy="38" r="17" fill="#ff9bb0" /><circle cx="64" cy="38" r="17" fill="#fff" /><circle cx="50" cy="22" r="17" fill="#8a5636" /></>,
  acai: <><path d="M10 48H90Q86 88 50 88T10 48Z" fill="#fff" /><ellipse cx="50" cy="48" rx="40" ry="13" fill="#5a2a6e" /><circle cx="34" cy="44" r="8" fill="#fff1b8" /><circle cx="50" cy="40" r="8" fill="#fff1b8" /><path d="M62 36q12-6 14 6q-10 10-14-6Z" fill="#e23b3b" /></>,
  doce: <><path d="M26 42H74L68 92H32Z" fill="#fff" /><path d="M36 42l3 50M50 42v50M64 42l-3 50" stroke="#e23b3b" strokeWidth="7" /><g fill="#fff3c9"><circle cx="30" cy="34" r="11" /><circle cx="46" cy="24" r="13" /><circle cx="62" cy="26" r="12" /><circle cx="72" cy="36" r="10" /><circle cx="50" cy="38" r="12" /></g></>,
  cafe: <><path d="M36 26q-8-8 0-16M52 26q-8-8 0-16" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M76 48q18 0 14 14t-20 10" stroke="#fff" strokeWidth="8" fill="none" /><path d="M14 38H78V62Q78 84 58 84H34Q14 84 14 62Z" fill="#fff" /><ellipse cx="46" cy="40" rx="30" ry="7" fill="#5b3320" /></>,
  bebida: <><path d="M72 40q20 0 18 20t-20 18" stroke="#fff" strokeWidth="8" fill="none" /><path d="M20 30H74V86Q74 92 68 92H26Q20 92 20 86Z" fill="#ffc233" /><path d="M34 46v32M47 46v32M60 46v32" stroke="#ffe08a" strokeWidth="6" strokeLinecap="round" /><g fill="#fff"><circle cx="26" cy="28" r="11" /><circle cx="42" cy="22" r="13" /><circle cx="58" cy="24" r="12" /><circle cx="70" cy="30" r="9" /></g></>,
}

export default function IconeComida({ tipo }: { tipo: Vontade }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {D[tipo]}
    </svg>
  )
}
