type Base = { cor: string; cor2: string }
export type Desenho = Base &
  (
    | { tipo: 'arara'; barriga: string; cara: string; curta?: boolean; topete?: string; bochecha?: string; testa?: string; faixa?: string }
    | { tipo: 'pato'; cabeca: string; bico: string; pescoco: number; colar?: string; bochecha?: string; topete?: string; calo?: boolean; pintas?: boolean }
    | { tipo: 'pernalta'; cabeca: string; bico: string; pescoco: number; penas?: boolean }
    | { tipo: 'galinha'; cabeca: string; bico: string; crista?: string; topete?: string; barriga?: string; pintas?: boolean }
    | { tipo: 'pavao'; leque: string; olho: string }
    | { tipo: 'tucano'; barriga: string; bico: string }
    | { tipo: 'quadrupede'; pescoco: number; la?: boolean; cabeca?: string; chifre?: 'curvo' | 'galhada'; barba?: boolean; pintas?: boolean; focinho?: boolean }
    | { tipo: 'macaco'; barba?: boolean; gorro?: string; tufo?: string }
    | { tipo: 'casco'; pele?: string; alto?: boolean; pintas?: string; orelha?: string; listras?: boolean; barba?: boolean }
    | { tipo: 'furao' }
  )

const Olho = ({ x, y, r = 4, claro }: { x: number; y: number; r?: number; claro?: boolean }) => (
  <>
    {claro && <circle cx={x} cy={y} r={r + 2.5} fill="#fff" />}
    <circle cx={x} cy={y} r={r} fill="#15151a" />
    <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
  </>
)
const PINTAS = [[70, 92], [86, 82], [102, 94], [84, 104], [116, 84], [122, 102], [60, 104], [102, 110]]

function Forma(d: Desenho) {
  switch (d.tipo) {
    case 'arara':
      return (
        <>
          <path d={d.curta ? 'M84 108L70 142L104 122Z' : 'M84 104L52 158L68 156L106 122Z'} fill={d.cor2} />
          <path d="M30 128H176" stroke="#8a5a34" strokeWidth="9" strokeLinecap="round" />
          <path d="M74 92C72 48 92 24 118 24C144 24 152 46 144 72C138 104 122 128 98 128C82 128 75 112 74 92Z" fill={d.cor} />
          <path d="M118 74C142 70 140 100 120 118C108 128 100 128 98 122C112 108 112 90 118 74Z" fill={d.barriga} />
          <path d="M76 82C74 112 82 126 92 134C110 118 112 86 100 70C90 66 78 70 76 82Z" fill={d.cor2} />
          {d.faixa && <path d="M77 86C82 92 100 92 108 86L106 98C98 104 84 102 77 98Z" fill={d.faixa} />}
          {d.topete && <path d="M108 28C100 10 92 6 84 4C92 14 94 22 100 34Z M116 26C112 10 106 2 100 -2C104 10 104 20 108 30Z" fill={d.topete} />}
          {d.testa && <path d="M112 25C130 20 146 32 147 46C136 42 122 38 112 25Z" fill={d.testa} />}
          <ellipse cx="129" cy="50" rx="15" ry="13" fill={d.cara} />
          {d.bochecha && <circle cx="122" cy="60" r="7" fill={d.bochecha} />}
          <path d="M140 40C162 38 166 58 154 74C152 64 146 60 138 60Z" fill="#26262b" />
          <Olho x={128} y={46} />
          <path d="M100 128v7M112 126v9" stroke="#4a4a52" strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'pato': {
      const topo = 84 - d.pescoco
      return (
        <>
          <path d="M44 96C30 90 24 80 26 70C38 78 50 78 62 84Z" fill={d.cor2} />
          <path d={`M126 100C128 ${topo + 30} 122 ${topo + 26} 134 ${topo}`} stroke={d.cabeca} strokeWidth={d.pescoco > 40 ? 17 : 22} strokeLinecap="round" fill="none" />
          <ellipse cx="90" cy="102" rx="54" ry="30" fill={d.cor} />
          <path d="M54 92C72 78 104 82 112 98C100 118 70 118 54 92Z" fill={d.cor2} />
          {d.pintas && PINTAS.slice(0, 5).map(([x, y]) => <circle key={x + y} cx={x} cy={y + 4} r="2.5" fill="#4d515b" />)}
          {d.colar && <path d="M118 90Q130 98 141 88" stroke={d.colar} strokeWidth="6" fill="none" />}
          {d.topete && <path d={`M138 ${topo - 14}C120 ${topo - 18} 108 ${topo - 4} 106 ${topo + 16}C116 ${topo + 8} 124 ${topo + 6} 130 ${topo + 4}Z`} fill={d.topete} />}
          <path d={`M144 ${topo - 6}Q168 ${topo - 4} 172 ${topo + 4}Q160 ${topo + 10} 144 ${topo + 8}Z`} fill={d.bico} />
          <circle cx="137" cy={topo} r="16" fill={d.cabeca} />
          {d.calo && <circle cx="150" cy={topo - 10} r="7" fill={d.bico} />}
          {d.bochecha && <path d={`M124 ${topo + 12}Q126 ${topo - 2} 138 ${topo + 4}Q138 ${topo + 14} 130 ${topo + 16}Z`} fill={d.bochecha} />}
          <Olho x={142} y={topo - 4} r={3.5} claro />
          <path d="M8 122q12-9 24 0t24 0 24 0 24 0 24 0 24 0 24 0 20 0V160H8Z" fill="#2abdef" />
          <path d="M40 140h34M104 146h46" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    }
    case 'pernalta': {
      const topo = 74 - d.pescoco
      return (
        <>
          <path d="M84 98L82 154M100 98L106 126L98 154" stroke={d.penas ? '#6b5a4c' : d.cor2} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={`M114 80C140 66 116 ${topo + 34} 130 ${topo + 6}`} stroke={d.penas ? d.cor2 : d.cor} strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M42 98C46 66 78 52 104 62C126 70 126 94 106 102C84 110 60 104 42 98Z" fill={d.cor} />
          <path d="M42 98C58 74 84 72 100 82C88 100 66 104 42 98Z" fill={d.cor2} />
          {d.penas && <path d="M46 100l-6 14M56 103l-4 14M68 106l-2 14M80 107v12" stroke={d.cor2} strokeWidth="6" strokeLinecap="round" />}
          <path d={d.penas ? `M140 ${topo}L160 ${topo + 8}L140 ${topo + 10}Z` : `M140 ${topo - 2}Q160 ${topo + 2} 154 ${topo + 22}Q148 ${topo + 14} 136 ${topo + 10}Z`} fill={d.bico} />
          <circle cx="133" cy={topo + 3} r="12" fill={d.cabeca} />
          <Olho x={136} y={topo} r={3} claro />
        </>
      )
    }
    case 'galinha':
      return (
        <>
          <path d="M88 122V150M108 122V150M80 151h16M100 151h16" stroke="#8a6a4a" strokeWidth="5" strokeLinecap="round" />
          <path d="M36 84C24 78 20 62 26 52C40 58 50 66 60 74Z" fill={d.cor2} />
          <path d="M36 88C40 58 76 60 96 72C108 78 114 60 122 46L140 52C142 96 124 126 92 126C62 126 38 114 36 88Z" fill={d.cor} />
          {d.barriga && <path d="M66 118C80 130 104 128 116 112C100 112 80 112 66 118Z" fill={d.barriga} />}
          <path d="M54 84C74 74 98 84 102 100C84 112 62 106 54 84Z" fill={d.cor2} />
          {d.pintas && PINTAS.map(([x, y]) => <circle key={x + y} cx={x - 4} cy={y} r="3" fill="#fff" />)}
          {d.topete && <path d="M116 40C112 26 118 16 130 14C142 14 150 24 148 38Z" fill={d.topete} />}
          {d.crista && <path d="M124 34L130 14L140 34Z" fill={d.crista} />}
          <path d="M143 38L162 46L143 52Z" fill={d.bico} />
          <circle cx="132" cy="44" r="14" fill={d.cabeca} />
          {d.crista && <path d="M138 56q6 10 0 14q-6-4 0-14Z" fill={d.crista} />}
          <Olho x={136} y={41} r={3.5} claro />
        </>
      )
    case 'pavao':
      return (
        <>
          {Array.from({ length: 13 }, (_, i) => (
            <g key={i} transform={`rotate(${-84 + i * 14} 100 118)`}>
              <path d="M100 118Q84 50 100 12Q116 50 100 118Z" fill={d.leque} stroke="#013e7f" strokeOpacity=".14" strokeWidth="2" />
              <ellipse cx="100" cy="30" rx="7" ry="10" fill={d.olho} />
              <circle cx="100" cy="32" r="4" fill={d.cor === '#ffffff' ? '#b9cfde' : '#1457b8'} />
            </g>
          ))}
          <path d="M92 138v16M108 138v16" stroke="#8a6a4a" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 62C116 62 112 84 118 100C124 124 114 142 100 142S76 124 82 100C88 84 84 62 100 62Z" fill={d.cor} stroke="#013e7f" strokeOpacity=".2" strokeWidth="2" />
          <path d="M100 56V40M94 57L88 43M106 57L112 43" stroke={d.cor} strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="66" r="14" fill={d.cor} stroke="#013e7f" strokeOpacity=".2" strokeWidth="2" />
          <path d="M95 70H105L100 80Z" fill="#f0a13c" />
          <Olho x={94} y={64} r={3} claro />
          <Olho x={106} y={64} r={3} claro />
        </>
      )
    case 'tucano':
      return (
        <>
          <path d="M70 108L48 154L66 154L92 124Z" fill={d.cor2} />
          <path d="M24 130H170" stroke="#8a5a34" strokeWidth="9" strokeLinecap="round" />
          <path d="M62 94C60 52 78 28 102 28C126 28 130 52 124 78C118 108 108 130 86 130C70 130 63 112 62 94Z" fill={d.cor} />
          <path d="M98 50C120 50 126 66 118 86C110 96 98 90 94 76C90 62 90 52 98 50Z" fill={d.barriga} />
          <path d="M112 36C146 24 182 40 184 74C170 60 142 62 114 64Z" fill={d.bico} />
          <path d="M184 74C185 60 178 48 170 42C166 52 170 62 184 74Z" fill="#1d1d24" />
          <ellipse cx="104" cy="46" rx="10" ry="9" fill="#f98a1c" />
          <Olho x={104} y={46} r={4} claro />
          <path d="M84 130v7M96 128v9" stroke="#4a8fbf" strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'quadrupede': {
      const cx = 132 + d.pescoco * 0.12
      const cy = 74 - d.pescoco
      const cara = d.cabeca ?? d.cor
      return (
        <>
          <path d="M56 104V148M74 108V150M106 108V150M122 104V148" stroke={d.cabeca ?? d.cor2} strokeWidth={d.focinho ? 14 : 11} strokeLinecap="round" />
          {d.focinho ? <path d="M36 82q-14-4-10-14t10 0" stroke={d.cor2} strokeWidth="5" fill="none" strokeLinecap="round" /> : <path d="M42 82Q28 84 30 100" stroke={d.la ? d.cor : d.cor2} strokeWidth="10" fill="none" strokeLinecap="round" />}
          <path d={`M118 92L${cx} ${cy + 6}`} stroke={d.cor} strokeWidth={d.la ? 30 : 24} strokeLinecap="round" />
          <rect x="38" y="66" width="96" height="52" rx="26" fill={d.cor} />
          {d.la && [[52, 70], [72, 64], [94, 64], [114, 68], [44, 88], [128, 88], [58, 110], [82, 114], [106, 112]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill={d.cor} />)}
          {d.la && <path d="M62 82q8 8 16 0M88 90q8 8 16 0M64 102q8 8 16 0" stroke={d.cor2} strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />}
          {d.pintas && PINTAS.map(([x, y]) => <circle key={x + y} cx={x - 6} cy={y - 8} r="3.5" fill="#fff" />)}
          {d.chifre === 'galhada' && (
            <path d={`M${cx - 6} ${cy - 10}C${cx - 24} ${cy - 22} ${cx - 26} ${cy - 34} ${cx - 20} ${cy - 44}M${cx - 21} ${cy - 24}l-14-6M${cx + 4} ${cy - 11}C${cx + 14} ${cy - 24} ${cx + 18} ${cy - 34} ${cx + 12} ${cy - 44}M${cx + 13} ${cy - 24}l12-8`} stroke="#e0c79c" strokeWidth="5" fill="none" strokeLinecap="round" />
          )}
          {d.chifre === 'curvo' && <path d={`M${cx} ${cy - 10}C${cx - 4} ${cy - 34} ${cx - 24} ${cy - 34} ${cx - 28} ${cy - 18}`} stroke="#7d6a55" strokeWidth="7" fill="none" strokeLinecap="round" />}
          <path d={d.focinho ? `M${cx - 14} ${cy - 10}l-2-18l18 10Z` : d.pescoco > 40 ? `M${cx - 10} ${cy - 8}l-4-22l12 14Z` : `M${cx - 10} ${cy - 6}l-20-2l12 14Z`} fill={d.focinho || !d.cabeca ? d.cor2 : cara} />
          {d.barba && <path d={`M${cx + 14} ${cy + 14}l2 18l-12-14Z`} fill={d.cor2} />}
          <ellipse cx={cx + 4} cy={cy} rx={d.focinho ? 22 : 18} ry={d.focinho ? 20 : 14} fill={cara} />
          <ellipse cx={cx + 20} cy={cy + 5} rx={d.focinho ? 9 : 12} ry={d.focinho ? 11 : 9} fill={d.focinho ? d.cor2 : cara} />
          {d.focinho ? <path d={`M${cx + 18} ${cy + 1}v7M${cx + 23} ${cy + 1}v7`} stroke="#a3485a" strokeWidth="3" strokeLinecap="round" /> : <circle cx={cx + 29} cy={cy + 2} r="3.5" fill="#33241c" />}
          <Olho x={cx + 7} y={cy - 4} r={3.5} claro={Boolean(d.cabeca)} />
        </>
      )
    }
    case 'macaco':
      return (
        <>
          <path d={d.tufo ? 'M72 128C24 140 14 96 36 74C48 62 60 74 50 82C34 96 46 120 76 112' : 'M72 128C30 138 22 104 42 92C54 86 58 100 48 104'} stroke={d.cor} strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M66 146C60 104 78 82 102 82S144 104 138 146Z" fill={d.cor} />
          <ellipse cx="102" cy="124" rx="20" ry="22" fill={d.cor2} />
          <path d="M76 98C62 116 66 130 84 134M128 98C142 116 138 130 120 134" stroke={d.cor} strokeWidth="12" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="148" rx="16" ry="8" fill={d.cor2} />
          <ellipse cx="126" cy="148" rx="16" ry="8" fill={d.cor2} />
          {d.tufo ? <path d="M72 58L48 34L54 56L42 60L60 72ZM132 58L156 34L150 56L162 60L144 72Z" fill={d.tufo} /> : <><circle cx="70" cy="58" r="11" fill={d.cor2} /><circle cx="134" cy="58" r="11" fill={d.cor2} /></>}
          <circle cx="102" cy="56" r="33" fill={d.cor} />
          {d.barba && <path d="M74 66C74 100 130 100 130 66Z" fill="#7a3416" />}
          <path d="M102 46C118 34 130 48 124 62C122 78 82 78 80 62C74 48 86 34 102 46Z" fill={d.cor2} />
          {d.gorro && <path d="M72 46C78 14 126 14 132 46C120 34 110 38 102 46C94 38 84 34 72 46Z" fill={d.gorro} />}
          <Olho x={91} y={54} r={4.5} />
          <Olho x={113} y={54} r={4.5} />
          <path d="M94 68q8 7 16 0" stroke="#33241c" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )
    case 'casco': {
      const pele = d.pele ?? d.cor2
      const y = d.alto ? 48 : 66
      return (
        <>
          <path d="M50 120l-6 24M78 124l-2 22M116 124l4 22M136 118l10 24" stroke={pele} strokeWidth="17" strokeLinecap="round" />
          <path d="M140 108C158 108 154 88 164 82" stroke={pele} strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="166" cy="78" r="14" fill={pele} />
          {d.orelha && <path d="M150 78h12" stroke={d.orelha} strokeWidth="6" strokeLinecap="round" />}
          {d.listras && <path d="M150 90l10 2M146 98l10 4" stroke={d.orelha} strokeWidth="3" strokeLinecap="round" />}
          {d.barba && <path d="M168 91v9M174 90v9" stroke="#fff" strokeWidth="3" strokeLinecap="round" />}
          <path d={`M30 122C30 ${y + 14} 56 ${y} 92 ${y}S152 ${y + 14} 152 122Z`} fill={d.cor} />
          <path d="M28 122H154" stroke={d.cor2} strokeWidth="9" strokeLinecap="round" />
          <g fill={d.cor2}>
            <path d={`M78 ${y + 14}h26l10 20l-12 18h-22l-12-18Z`} opacity=".9" />
            <path d={`M44 ${y + 40}l14-18l8 14l-8 16h-14ZM140 ${y + 40}l-14-18l-8 14l8 16h14Z`} opacity=".9" />
          </g>
          {d.pintas && [[158, 74], [52, 134], [80, 138], [118, 138], [140, 132]].map(([x, py]) => <circle key={x} cx={x} cy={py} r="4" fill={d.pintas} />)}
          <Olho x={171} y={75} r={3} claro />
        </>
      )
    }
    case 'furao':
      return (
        <>
          <path d="M44 112Q16 112 12 90" stroke={d.cor2} strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M52 118v24M72 122v22M118 122v22M136 116v24" stroke={d.cor2} strokeWidth="11" strokeLinecap="round" />
          <path d="M38 112C40 78 74 92 96 90C116 88 124 72 140 70L156 92C150 120 128 128 96 128C64 128 38 130 38 112Z" fill={d.cor} />
          <circle cx="140" cy="60" r="8" fill={d.cor2} /><circle cx="160" cy="60" r="8" fill={d.cor2} />
          <path d="M128 78C128 58 170 54 178 78C186 90 172 98 152 98C136 98 128 92 128 78Z" fill="#fbf4e8" />
          <path d="M136 74C146 64 168 64 174 76C164 86 148 84 136 74Z" fill={d.cor2} />
          <Olho x={160} y={75} r={3.5} claro />
          <circle cx="181" cy="84" r="4.5" fill="#e07a86" />
        </>
      )
  }
}

/** Desenho de um bicho do zoológico, em SVG. */
export default function Bicho({ desenho }: { desenho: Desenho }) {
  return (
    <svg viewBox="0 -18 200 182" aria-hidden="true">
      <Forma {...desenho} />
    </svg>
  )
}
