type Props = { color: string; ref?: React.Ref<HTMLDivElement> }

export default function Boia({ color, ref }: Props) {
  return (
    <div className="boia" ref={ref}>
      <svg viewBox="0 0 200 200">
        <g fill="none">
          <circle cx="100" cy="100" r="70" stroke="#fff" strokeWidth="50" />
          <circle cx="100" cy="100" r="70" stroke={color} strokeWidth="50" pathLength="80" strokeDasharray="10 10" />
          <circle cx="100" cy="100" r="86" stroke="#013e7f" strokeOpacity=".16" strokeWidth="18" />
          <path d="M46 72A62 62 0 0 1 86 40" stroke="#fff" strokeOpacity=".9" strokeWidth="9" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
