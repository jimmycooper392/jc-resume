export function PortraitIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn corporate doodle portrait of Jimmy Copper"
    >
      <defs>
        <radialGradient id="parchmentBg" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#FCF9F2" />
          <stop offset="100%" stopColor="#EFE6D5" />
        </radialGradient>
        <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#28384D" />
          <stop offset="55%" stopColor="#1E2B3C" />
          <stop offset="100%" stopColor="#16202E" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E2A476" />
          <stop offset="100%" stopColor="#CF8D5E" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="400" height="400" fill="url(#parchmentBg)" />

      {/* Subtle watercolor blotches on background */}
      <circle cx="90" cy="95" r="45" fill="#E6DAC3" opacity="0.35" />
      <circle cx="315" cy="120" r="55" fill="#E6DAC3" opacity="0.3" />

      {/* Back Hair Layer */}
      <path
        d="M132 165 C122 125, 138 72, 198 66 C248 61, 278 92, 272 145 C270 162, 265 175, 258 182 L142 182 Z"
        fill="#18191C"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Neck */}
      <path
        d="M174 222 L174 268 L226 268 L226 222 Z"
        fill="#C98557"
        stroke="#0F172A"
        strokeWidth="3"
      />
      {/* Neck Shadow under Chin */}
      <path
        d="M174 225 Q200 245 226 225 L226 238 Q200 252 174 238 Z"
        fill="#A96940"
        opacity="0.55"
      />

      {/* Ears */}
      <path
        d="M138 158 C124 156, 121 184, 136 190 C140 192, 143 190, 144 186"
        fill="url(#skinGrad)"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M134 166 C129 168, 129 180, 135 182"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M262 158 C276 156, 279 184, 264 190 C260 192, 257 190, 256 186"
        fill="url(#skinGrad)"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M266 166 C271 168, 271 180, 265 182"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Face Contour */}
      <path
        d="M140 135 C140 96, 260 96, 260 135 C260 186, 245 228, 200 232 C155 228, 140 186, 140 135 Z"
        fill="url(#skinGrad)"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Cheek Warmth */}
      <ellipse cx="160" cy="184" rx="11" ry="6" fill="#C96D4B" opacity="0.28" />
      <ellipse cx="240" cy="184" rx="11" ry="6" fill="#C96D4B" opacity="0.28" />

      {/* Messy Corporate Hair (Top & Front Locks) */}
      <path
        d="M136 146 
                 C130 132, 124 128, 118 126 
                 C126 116, 132 108, 134 96 
                 C128 94, 124 90, 122 86 
                 C134 82, 144 76, 152 64 
                 C150 58, 150 52, 154 48 
                 C162 56, 172 60, 184 56 
                 C192 46, 204 42, 214 38 
                 C214 48, 212 56, 218 60 
                 C228 54, 240 52, 250 56 
                 C246 64, 244 70, 248 74 
                 C260 72, 272 74, 282 72 
                 C276 84, 268 92, 262 98 
                 C270 104, 274 114, 272 126 
                 C266 122, 262 122, 260 132 
                 C254 114, 240 104, 224 102 
                 C218 112, 206 118, 194 120 
                 C200 110, 202 102, 198 96 
                 C184 106, 170 112, 154 112 
                 C146 122, 142 134, 136 146 Z"
        fill="#18191C"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Subtle Hair Highlight Strokes */}
      <path
        d="M168 72 Q186 64 204 68"
        fill="none"
        stroke="#475569"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M222 76 Q238 74 252 80"
        fill="none"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Eyebrows */}
      <path
        d="M156 138 Q170 132 184 137"
        fill="none"
        stroke="#18191C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M216 137 Q230 132 244 138"
        fill="none"
        stroke="#18191C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <ellipse cx="171" cy="161" rx="4.5" ry="6.5" fill="#0F172A" />
      <circle cx="172.5" cy="158.5" r="1.5" fill="#FFFFFF" />

      <ellipse cx="229" cy="161" rx="4.5" ry="6.5" fill="#0F172A" />
      <circle cx="230.5" cy="158.5" r="1.5" fill="#FFFFFF" />

      {/* Round Glasses */}
      <circle
        cx="171"
        cy="161"
        r="21"
        fill="rgba(255,255,255,0.08)"
        stroke="#0F172A"
        strokeWidth="3.2"
      />
      <circle
        cx="229"
        cy="161"
        r="21"
        fill="rgba(255,255,255,0.08)"
        stroke="#0F172A"
        strokeWidth="3.2"
      />
      {/* Glasses Bridge & Temples */}
      <path
        d="M192 160 Q200 156 208 160"
        fill="none"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="140"
        y1="158"
        x2="150"
        y2="160"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="250"
        y1="160"
        x2="260"
        y2="158"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Nose */}
      <path
        d="M200 163 L197 179 Q200 183 205 180"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Friendly Confident Smile */}
      <path
        d="M181 198 Q200 207 219 198"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M195 208 Q200 210 205 208"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Suit & Shirt Bust */}
      {/* White Dress Shirt */}
      <path
        d="M158 256 L200 375 L242 256 L224 246 L176 246 Z"
        fill="#F8F5EE"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Shirt Collar Left & Right */}
      <path
        d="M174 244 L164 266 L188 278 L198 264 Z"
        fill="#F8F5EE"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M226 244 L236 266 L212 278 L202 264 Z"
        fill="#F8F5EE"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Solid Black Tie */}
      {/* Tie Knot */}
      <path
        d="M188 262 L212 262 L207 278 L193 278 Z"
        fill="#181A1F"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Tie Blade */}
      <path
        d="M193 278 L207 278 L215 368 L200 378 L185 368 Z"
        fill="#1E2026"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Subtle Tie Crease Line */}
      <line
        x1="200"
        y1="282"
        x2="200"
        y2="365"
        stroke="#334155"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Navy Corporate Suit Jacket */}
      <path
        d="M78 375 
                 C82 315, 96 282, 134 268 
                 L166 254 
                 L194 375 
                 L206 375 
                 L234 254 
                 L266 268 
                 C304 282, 318 315, 322 375 
                 C265 386, 135 386, 78 375 Z"
        fill="url(#suitGrad)"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Suit Lapels */}
      <path
        d="M166 254 L145 288 L160 296 L152 308 L192 375"
        fill="#233246"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M234 254 L255 288 L240 296 L248 308 L208 375"
        fill="#233246"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Suit Pocket Detail */}
      <rect
        x="242"
        y="328"
        width="38"
        height="7"
        rx="2"
        fill="#1E2B3C"
        stroke="#0F172A"
        strokeWidth="2.4"
      />

      {/* Shoulder Seam Lines */}
      <path
        d="M115 280 Q112 325 108 374"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M285 280 Q288 325 292 374"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

