import "../styles/botanical-foliage.css";

// Original botanical linework, used only as a decorative background.
export default function BotanicalFoliage({ className, lean = 0 }: { className: string; lean?: number }) {
  return <svg className={`botanical-foliage ${className}`} viewBox="0 0 320 460" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path className="botanical-stem-edge" d="M0 430C55 428 119 408 147 370" />
    <g transform={`translate(70 0) rotate(${lean} 77 370)`}>
    <path d="M77 370C83 324 111 278 104 225S74 133 98 38" />
    <path d="M98 40C87 27 93 12 102 3C110 17 108 30 98 40Z M98 38L102 7" />
    <path d="M94 77C70 80 48 60 45 36C70 40 92 54 94 77Z M92 74C76 63 63 51 49 40" />
    <path d="M91 109C113 105 136 83 139 57C113 65 93 85 91 109Z M94 106C108 92 121 77 135 62" />
    <path d="M91 145C67 144 40 122 35 93C62 98 84 118 91 145Z M87 141C68 124 54 111 39 98" />
    <path d="M98 181C122 173 148 145 149 116C122 128 101 154 98 181Z M101 176C117 159 132 139 145 121" />
    <path d="M104 220C78 215 49 192 47 164C73 174 96 193 104 220Z M100 216C84 199 65 184 51 169" />
    <path d="M105 252C131 249 158 228 166 201C137 205 114 224 105 252Z M110 248C130 233 147 220 161 205" />
    <path d="M99 287C72 286 39 261 34 231C63 238 89 260 99 287Z M95 283C75 267 56 251 39 236" />
    <path d="M88 323C113 326 143 308 157 281C128 279 100 297 88 323Z M94 320C116 308 136 296 151 285" />
    <path d="M92 86L87 88M99 194L104 196M102 267L96 269M83 342L88 340" opacity=".65" />
    </g>
  </svg>;
}

