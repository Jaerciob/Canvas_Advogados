import { Link } from "wouter";

export function Header() {
  return (
    <header className="bg-[#010D26] text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" className="h-12">
                <circle cx="60" cy="75" r="45" fill="#0a3463" />
                <g transform="translate(60, 75) rotate(20) translate(-60, -75)">
                  <line x1="60" y1="45" x2="90" y2="75" stroke="#1a4a7a" stroke-width="2.5" />
                  <line x1="90" y1="75" x2="60" y2="105" stroke="#1a4a7a" stroke-width="2.5" />
                  <line x1="60" y1="105" x2="30" y2="75" stroke="#1a4a7a" stroke-width="2.5" />
                  <line x1="30" y1="75" x2="60" y2="45" stroke="#1a4a7a" stroke-width="2.5" />
                  <circle cx="60" cy="45" r="8" fill="#f7a707" />
                  <circle cx="90" cy="75" r="8" fill="#f7a707" />
                  <circle cx="60" cy="105" r="8" fill="#f7a707" />
                  <circle cx="30" cy="75" r="8" fill="#f7a707" />
                </g>
                <text x="120" y="70" fontFamily="Arial, sans-serif" fontSize="32" fontWeight="bold" fill="#0a3463">
                  Marketing
                </text>
                <line x1="120" y1="80" x2="285" y2="80" stroke="#0a3463" strokeWidth="2" />
                <text x="120" y="105" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold">
                  <tspan fill="#0a3463">EXPONENC</tspan><tspan fill="#f7a707">IA</tspan><tspan fill="#0a3463">L</tspan>
                </text>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}