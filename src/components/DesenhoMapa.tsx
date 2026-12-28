import type { ReactNode } from 'react'

const Torre = ({ x, y, cor, cor2, h = 44 }: { x: number; y: number; cor: string; cor2: string; h?: number }) => (
  <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="22" cy="12" rx="30" ry="10" fill="#2abdef" />
    <path d={`M-12 12V${-h}M6 12V${-h}M-12 ${-h * 0.6}L6 ${-h * 0.2}M6 ${-h * 0.6}L-12 ${-h * 0.2}`} stroke="#8d6a4d" strokeWidth="4" />
    <path d={`M-18 ${-h}L-3 ${-h - 14}L12 ${-h}Z`} fill="#c2452c" />
    <path d={`M6 ${-h + 4}C40 ${-h} 40 ${-h * 0.55} 14 ${-h * 0.45}S10 -4 36 8`} stroke={cor2} strokeWidth="12" />
    <path d={`M6 ${-h + 4}C40 ${-h} 40 ${-h * 0.55} 14 ${-h * 0.45}S10 -4 36 8`} stroke={cor} strokeWidth="7" />
  </g>
)
const Lago = ({ d, cor = '#2abdef' }: { d: string; cor?: string }) => (
  <>
    <path d={d} fill="#b98a5c" stroke="#b98a5c" strokeWidth="12" strokeLinejoin="round" />
    <path d={d} fill={cor} />
  </>
)
const Quiosque = ({ x, y, cor = '#c98e50' }: { x: number; y: number; cor?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-12 0V14M12 0V14" stroke="#7d5a3c" strokeWidth="4" />
    <path d="M-24 2L0 -18L24 2Z" fill={cor} />
  </g>
)
const Quadra = ({ x, y, cor }: { x: number; y: number; cor: string }): ReactNode => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-34 -16H28L38 16H-30Z" fill={cor} />
    <path d="M-26 -11H24L31 11H-23ZM-1 -11L4 11" stroke="#fff" strokeWidth="2" fill="none" />
  </g>
)
const PALMEIRAS = [
  [40, 60], [90, 40], [60, 190], [36, 380], [150, 398], [246, 34], [420, 46], [444, 160], [310, 212], [690, 30], [820, 40], [870, 66], [400, 236], [420, 398], [600, 402], [780, 404],
  [860, 404], [1010, 34], [1196, 48], [1260, 70], [1180, 96], [720, 272], [1050, 252], [1080, 292], [1180, 404], [1300, 404], [1340, 330], [1400, 236], [1480, 372], [1450, 404], [1236, 398],
  [560, 150], [700, 120], [1010, 120], [1240, 120], [1420, 60], [1530, 60], [1540, 170],
]

/** O chão do mapa. As posições seguem o mapa em PDF do parque; o desenho é nosso. */
export default function DesenhoMapa() {
  return (
    <svg viewBox="0 0 1560 430" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 0H1560V430H0Z" fill="#8fd49a" />
      <path d="M930 0H1560V430H1510C1500 330 1470 220 1390 60L930 50Z" fill="#aab6bf" />
      <path d="M1400 30h60M1410 60h60M1440 120h70M1460 160h70M1480 200h60M1500 250h50" stroke="#fff" strokeWidth="3" strokeDasharray="4 14" />
      <path d="M60 190C40 300 60 372 200 396S700 420 1000 416S1440 420 1492 380C1500 300 1450 210 1390 100C1250 120 1100 100 1010 150S760 210 660 218S420 240 250 176S70 150 60 190Z" fill="#f7e2ae" />
      <path d="M240 176C380 250 520 204 690 214S980 130 1400 116" fill="none" stroke="#aab6bf" strokeWidth="26" strokeLinecap="round" />
      <path d="M236 172C240 90 420 170 470 150S700 130 760 150" fill="none" stroke="#aab6bf" strokeWidth="22" strokeLinecap="round" />
      {/* piscinas */}
      <Lago d="M740 268C750 236 850 236 862 274C870 318 838 334 800 334S734 310 740 268Z" />
      <Lago d="M924 270C930 236 1064 232 1072 272C1078 330 1040 372 1000 372S914 330 924 270Z" />
      <path d="M940 304q14-10 28 0t28 0 28 0 28 0M948 326q14-10 28 0t28 0 28 0" stroke="#fff" strokeOpacity=".8" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M752 300q12-9 24 0t24 0 24 0 24 0" stroke="#fff" strokeOpacity=".8" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Lago d="M846 336C852 316 900 316 904 336S890 366 872 366S842 354 846 336Z" cor="#7fe0dc" />
      <Lago d="M914 334C920 320 950 320 954 336S944 360 932 360S910 348 914 334Z" cor="#f3efe6" />
      <Lago d="M830 240C834 226 878 226 882 242S868 258 856 258S826 254 830 240Z" />
      <Lago d="M906 236C910 224 946 224 950 238S938 252 928 252S902 248 906 236Z" cor="#4cc7d9" />
      <Lago d="M1300 268C1306 246 1370 246 1376 270S1356 300 1338 300S1294 290 1300 268Z" cor="#4cc7d9" />
      <Lago d="M1290 208C1296 192 1356 192 1362 208S1344 232 1326 232S1284 224 1290 208Z" cor="#4cc7d9" />
      <Lago d="M1400 300C1406 268 1476 264 1482 302S1460 344 1440 344S1392 332 1400 300Z" />
      <Lago d="M1340 138H1388V160H1340Z" />
      <Lago d="M704 326H774V354H704Z" />
      <path d="M708 335H770M708 345H770" stroke="#fff" strokeWidth="2" strokeDasharray="5 4" />
      <Lago d="M1352 368C1356 350 1432 350 1438 368S1420 392 1396 392S1348 386 1352 368Z" />
      {/* rios */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M520 240C560 212 690 226 694 262S620 306 560 296S556 262 610 262" stroke="#b98a5c" strokeWidth="28" />
        <path d="M520 240C560 212 690 226 694 262S620 306 560 296S556 262 610 262" stroke="#2abdef" strokeWidth="17" />
        <path d="M770 202C830 224 940 196 1010 206S1030 236 990 232" stroke="#b98a5c" strokeWidth="24" />
        <path d="M770 202C830 224 940 196 1010 206S1030 236 990 232" stroke="#2abdef" strokeWidth="14" />
        <path d="M800 170C850 160 900 190 1000 186" stroke="#1e55c4" strokeWidth="9" />
      </g>
      {/* clube das crianças e vizinhas */}
      <Lago d="M1078 206C1090 172 1290 170 1296 206S1230 278 1186 276S1070 246 1078 206Z" />
      <circle cx="1254" cy="208" r="24" fill="#f79b78" />
      <path d="M1230 208h48M1254 184v48M1237 191l34 34M1271 191l-34 34" stroke="#1e55c4" strokeWidth="6" />
      <path d="M1100 200q18-34 40 0Z" fill="#ffc233" />
      <path d="M1106 212V190M1134 212V190" stroke="#f76707" strokeWidth="5" />
      <path d="M1184 262V228H1210V262" stroke="#f76707" strokeWidth="5" fill="none" />
      <path d="M1186 232l26-12l6 18l-24 6Z" fill="#0b7a55" />
      <path d="M1036 196v-16M1050 196v-24M1064 196v-16" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {/* torres */}
      <Torre x={190} y={150} cor="#ffc233" cor2="#f76707" h={76} />
      <Torre x={468} y={120} cor="#e3f7fe" cor2="#c9a06e" h={24} />
      <Torre x={530} y={110} cor="#2abdef" cor2="#0f79b8" h={44} />
      <Torre x={572} y={118} cor="#ffc233" cor2="#c98e1c" h={58} />
      <Torre x={606} y={96} cor="#3cc07f" cor2="#0b7a55" h={58} />
      <Torre x={642} y={122} cor="#8fdef8" cor2="#3a9cc6" h={46} />
      <Torre x={588} y={226} cor="#ffc233" cor2="#c98e1c" h={26} />
      <Torre x={490} y={378} cor="#f76707" cor2="#fff" h={88} />
      <Torre x={530} y={384} cor="#2abdef" cor2="#013e7f" h={56} />
      <Torre x={1254} y={310} cor="#2abdef" cor2="#0f79b8" h={62} />
      <Torre x={1218} y={362} cor="#8fdef8" cor2="#3a9cc6" h={36} />
      <Torre x={1112} y={372} cor="#3cc07f" cor2="#0b7a55" h={34} />
      <Torre x={1294} y={176} cor="#2abdef" cor2="#0f79b8" h={18} />
      <Torre x={236} y={344} cor="#e8357a" cor2="#a31d50" h={26} />
      <Torre x={268} y={290} cor="#f05a28" cor2="#a83a14" h={18} />
      <path d="M700 86C720 20 790 20 790 62S730 96 760 108" stroke="#f76707" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M700 86C720 20 790 20 790 62S730 96 760 108" stroke="#ffc233" strokeWidth="13" strokeDasharray="12 16" fill="none" />
      <path d="M664 152Q706 226 748 152" stroke="#d9540a" strokeWidth="18" fill="none" />
      <path d="M664 152Q706 226 748 152" stroke="#f97a24" strokeWidth="11" fill="none" />
      <path d="M1136 270L1100 330" stroke="#6b5a4c" strokeWidth="2.5" />
      <Quiosque x={1136} y={258} />
      <path d="M1070 398V352L1050 356M1070 352L1094 358M1050 356V376M1094 358V380" stroke="#e0a010" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M868 130C872 98 972 98 978 130Q920 152 868 130Z" fill="#1e55c4" />
      <path d="M884 126C892 108 954 108 962 126Q920 140 884 126Z" fill="#fff" />
      <path d="M776 200L796 164L816 200Z" fill="#8b5a3b" /><path d="M789 176L796 164L803 176L796 184Z" fill="#f76707" />
      <path d="M976 176V152Q984 134 992 152V176Z" fill="#fff" /><path d="M977 150Q984 134 991 150Z" fill="#d3202f" /><path d="M976 166l-8 14h32l-8-14Z" fill="#d3202f" />
      <path d="M90 330C90 302 130 302 134 326Q144 318 146 306Q156 318 142 336Q112 350 90 330Z" fill="#1c62c4" />
      {/* zoológico, academia e quadras */}
      <Quiosque x={286} y={96} /><Quiosque x={386} y={120} /><Quiosque x={330} y={72} cor="#a9713c" />
      <ellipse cx="342" cy="138" rx="26" ry="10" fill="#2abdef" />
      <path d="M262 160H400" stroke="#8b5a3b" strokeWidth="4" strokeDasharray="4 8" />
      <path d="M646 342L672 324L698 342V372H646Z" fill="#e3edf2" /><path d="M640 344L672 320L704 344Z" fill="#7c93a3" />
      <Quadra x={1064} y={90} cor="#d0683b" /><Quadra x={1138} y={88} cor="#d0683b" /><Quadra x={970} y={90} cor="#4a90d0" />
      {PALMEIRAS.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
          <path d="M0 14Q-3 4 1 -6" stroke="#a87748" strokeWidth="4" />
          <path d="M1 -6q-12-8-17 4M1 -6q12-8 17 4M1 -6q-6-12-14-9M1 -6q6-12 14-9M1 -6v10" stroke="#1f9a58" strokeWidth="5" />
        </g>
      ))}
    </svg>
  )
}
