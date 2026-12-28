/** Sol listrado, desenhado em volta de (0, 0) com raio 100. */
export default function Sol() {
  return (
    <>
      <circle r="100" fill="#f76707" />
      <g fill="none" stroke="#ffc233" strokeLinecap="round">
        <path d="M-88 22q22-12 44 0t44 0 44 0 44 0" strokeWidth="5" />
        <path d="M-78 44q19.500-12 39 0t39 0 39 0 39 0" strokeWidth="8" />
        <path d="M-56 68q14-11 28 0t28 0 28 0 28 0" strokeWidth="11" />
      </g>
    </>
  )
}
