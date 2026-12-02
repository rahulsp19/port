import { useId } from 'react'
const wires = ['M-12 52C55 2 89 95 154 44S239 13 296 51 399 15 452 48 537 17 598 45 698 17 772 47','M-12 34C55 96 96 0 161 49S236 85 306 43 391 81 463 39 547 85 615 42 703 91 772 30','M-12 63C81 55 64 12 113 22S162 90 212 67 258 19 303 26 338 88 383 63 448 14 490 31 529 83 570 65 624 14 666 27 710 76 772 61','M-12 45C69 21 129 70 201 41S304 73 369 42 470 71 537 44 647 72 772 43']
const bulbs = [[18,48,-65],[47,63,80],[79,25,-35],[112,49,30],[142,67,75],[174,35,-45],[206,56,70],[239,30,-55],[268,60,45],[301,39,-75],[332,67,55],[365,27,-35],[397,55,65],[428,36,-55],[457,66,70],[490,29,-45],[521,54,65],[551,38,-65],[583,67,45],[615,27,-30],[645,56,70],[678,40,-65],[708,66,55],[740,30,-40]]
export default function QuoteLights() {
 const id=useId().replace(/:/g,'')
 return <div className="quote-lighting" aria-hidden="true"><svg viewBox="0 0 760 340" className="quote-light-strands">
 <defs>
 <linearGradient id={`${id}-wire`} x2="0" y2="1"><stop stopColor="#91816d"/><stop offset=".35" stopColor="#504337"/><stop offset=".7" stopColor="#241e19"/><stop offset="1" stopColor="#6d5b47"/></linearGradient>
 <linearGradient id={`${id}-glass`}><stop stopColor="#b9bdb8"/><stop offset=".4" stopColor="#ecede6"/><stop offset="1" stopColor="#7b827c"/></linearGradient>
 <radialGradient id={`${id}-halo`}><stop stopColor="#ffd779" stopOpacity=".4"/><stop offset=".35" stopColor="#ffc568" stopOpacity=".1"/><stop offset="1" stopColor="#ffc568" stopOpacity="0"/></radialGradient>
 </defs>
 {wires.map(d=><g key={d}><path d={d} fill="none" stroke="#1e1914" strokeWidth="3.7"/><path d={d} fill="none" stroke={`url(#${id}-wire)`} strokeWidth="2.5"/><path d={d} fill="none" stroke="#a18b70" strokeOpacity=".4" strokeWidth=".55" transform="translate(0,-.7)"/></g>)}
 {bulbs.map(([x,y,angle],i)=><g key={x} transform={`translate(${x} ${y})`}><g transform={`rotate(${angle})`}><path d="M0 0v8" stroke="#46392c" strokeWidth="2"/><rect x="-2.6" y="5" width="5.2" height="7" rx="1" fill={`url(#${id}-wire)`}/><rect x="-2" y="11" width="4" height="7" rx="2" fill={`url(#${id}-glass)`}/></g><g className="quote-bulb-power" style={{animationDelay:`${-(i%6)*.32}s`}}><g transform={`rotate(${angle})`}><circle cy="15" r="18" fill={`url(#${id}-halo)`}/><rect x="-1.7" y="11.5" width="3.4" height="6" rx="1.6" fill="#fff4c3"/></g></g></g>)}
 </svg></div>
}


