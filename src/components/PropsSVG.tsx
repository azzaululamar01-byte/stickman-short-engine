import React from 'react';
import {PropType} from '../types';

type Props = {
  type: PropType;
  frame: number;
  fps: number;
  label?: string;
};

export const PropsSVG: React.FC<Props> = ({type, frame, fps, label}) => {
  if (type === 'none') return null;
  const t = frame / fps;
  const floatY = Math.sin(t * 3.5) * 9;
  const wobble = Math.sin(t * 6) * 4;

  const renderGraphic = () => {
    switch (type) {
      case 'phone':
        return (
          <g>
            <rect x={-52} y={-92} width={104} height={184} rx={18} fill="#18181B" stroke="#111827" strokeWidth={6} />
            <rect x={-42} y={-76} width={84} height={144} rx={8} fill="#38BDF8" />
            <circle cx={0} cy={78} r={6} fill="#94A3B8" />
            <text x={0} y={8} textAnchor="middle" fontSize={32} fontWeight={900} fill="#FFFFFF" fontFamily="sans-serif">
              {label || '02:00'}
            </text>
          </g>
        );
      case 'battery_low':
        return (
          <g>
            <rect x={-78} y={-44} width={144} height={88} rx={12} fill="#FFFFFF" stroke="#18181B" strokeWidth={7} />
            <rect x={66} y={-20} width={14} height={40} rx={4} fill="#18181B" />
            <rect x={-66} y={-32} width={28} height={64} rx={6} fill={Math.sin(t * 10) > 0 ? '#EF4444' : '#FCA5A5'} />
            <text x={14} y={14} textAnchor="middle" fontSize={36} fontWeight={900} fill="#EF4444" fontFamily="sans-serif">
              {label || '1%'}
            </text>
          </g>
        );
      case 'coffee':
        return (
          <g>
            <path d="M -52 -32 L 52 -32 L 42 58 Q 40 72 26 72 L -26 72 Q -40 72 -42 58 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth={7} />
            <path d="M 48 -14 Q 82 -14 82 14 Q 82 42 44 42" fill="none" stroke="#18181B" strokeWidth={9} strokeLinecap="round" />
            <rect x={-40} y={-20} width={80} height={18} rx={6} fill="#78350F" />
            <path d="M -22 -48 Q -30 -76 -16 -96" fill="none" stroke="#94A3B8" strokeWidth={6} strokeLinecap="round" opacity={0.85} transform={`translate(0, ${Math.sin(t * 5) * 4})`} />
            <path d="M 14 -48 Q 22 -76 8 -96" fill="none" stroke="#94A3B8" strokeWidth={6} strokeLinecap="round" opacity={0.85} transform={`translate(0, ${Math.cos(t * 5) * 4})`} />
          </g>
        );
      case 'clock':
        return (
          <g>
            <circle cx={0} cy={0} r={76} fill="#FFFFFF" stroke="#18181B" strokeWidth={8} />
            {[0, 90, 180, 270].map((deg) => (
              <line key={deg} x1={0} y1={-62} x2={0} y2={-50} stroke="#18181B" strokeWidth={6} strokeLinecap="round" transform={`rotate(${deg})`} />
            ))}
            <line x1={0} y1={0} x2={0} y2={-42} stroke="#18181B" strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 40})`} />
            <line x1={0} y1={0} x2={0} y2={-56} stroke="#EF4444" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 360})`} />
            <circle cx={0} cy={0} r={7} fill="#18181B" />
            {label && (
              <g transform="translate(0, 114)">
                <rect x={-78} y={-26} width={156} height={44} rx={22} fill="#18181B" />
                <text x={0} y={5} textAnchor="middle" fontSize={26} fontWeight={900} fill="#FFFFFF" fontFamily="sans-serif">
                  {label}
                </text>
              </g>
            )}
          </g>
        );
      case 'money':
        return (
          <g transform={`rotate(${wobble})`}>
            <rect x={-76} y={-42} width={152} height={84} rx={10} fill="#22C55E" stroke="#18181B" strokeWidth={6} />
            <rect x={-64} y={-30} width={128} height={60} rx={6} fill="#86EFAC" />
            <circle cx={0} cy={0} r={22} fill="#16A34A" stroke="#14532D" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontSize={28} fontWeight={900} fill="#FFFFFF" fontFamily="sans-serif">
              {label || 'Rp'}
            </text>
          </g>
        );
      case 'lamp':
        return (
          <g>
            <polygon points="-38,-20 38,-20 68,54 -68,54" fill="#FACC15" stroke="#18181B" strokeWidth={6} strokeLinejoin="round" />
            <rect x={-10} y={54} width={20} height={44} fill="#18181B" />
            <ellipse cx={0} cy={100} rx={44} ry={10} fill="#18181B" />
          </g>
        );
      case 'warning':
        return (
          <g transform={`scale(${1 + Math.sin(t * 9) * 0.06})`}>
            <polygon points="0,-78 82,64 -82,64" fill="#FACC15" stroke="#18181B" strokeWidth={8} strokeLinejoin="round" />
            <rect x={-7} y={-30} width={14} height={50} rx={7} fill="#18181B" />
            <circle cx={0} cy={40} r={9} fill="#18181B" />
          </g>
        );
      case 'lightbulb':
        return (
          <g>
            <circle cx={0} cy={-16} r={54} fill="#FDE047" stroke="#18181B" strokeWidth={7} />
            <rect x={-22} y={32} width={44} height={32} rx={6} fill="#94A3B8" stroke="#18181B" strokeWidth={6} />
            <line x1={0} y1={-88} x2={0} y2={-110} stroke="#F59E0B" strokeWidth={8} strokeLinecap="round" />
            <line x1={68} y1={-46} x2={88} y2={-58} stroke="#F59E0B" strokeWidth={8} strokeLinecap="round" />
            <line x1={-68} y1={-46} x2={-88} y2={-58} stroke="#F59E0B" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      case 'fire':
        return (
          <g transform={`scale(${1 + Math.sin(t * 14) * 0.08})`}>
            <path d="M 0 -86 C 48 -36 74 0 58 46 C 44 82 -44 82 -58 46 C -74 0 -32 -30 -16 -52 C -8 -36 -4 -26 0 -86 Z" fill="#EF4444" stroke="#18181B" strokeWidth={6} strokeLinejoin="round" />
            <path d="M 0 -22 C 26 2 34 26 22 48 C 12 66 -12 66 -22 48 C -34 26 -14 4 0 -22 Z" fill="#FACC15" />
          </g>
        );
      case 'ghost':
        return (
          <g transform={`translate(0, ${Math.sin(t * 4) * 10})`}>
            <path d="M -52 64 L -52 -16 C -52 -56 52 -56 52 -16 L 52 64 L 34 46 L 17 64 L 0 46 L -17 64 L -34 46 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth={7} strokeLinejoin="round" />
            <circle cx={-16} cy={-12} r={8} fill="#18181B" />
            <circle cx={16} cy={-12} r={8} fill="#18181B" />
            <ellipse cx={0} cy={14} rx={10} ry={12} fill="#18181B" />
          </g>
        );
      case 'door':
        return (
          <g>
            <rect x={-52} y={-86} width={104} height={172} rx={6} fill="#92400E" stroke="#18181B" strokeWidth={7} />
            <rect x={-36} y={-68} width={72} height={60} rx={4} fill="#B45309" stroke="#18181B" strokeWidth={4} />
            <rect x={-36} y={8} width={72} height={62} rx={4} fill="#B45309" stroke="#18181B" strokeWidth={4} />
            <circle cx={34} cy={0} r={8} fill="#FACC15" stroke="#18181B" strokeWidth={3} />
          </g>
        );
      case 'brain':
        return (
          <g>
            <path d="M -50 18 C -72 10 -70 -28 -44 -36 C -42 -66 -6 -72 8 -50 C 32 -70 68 -50 58 -18 C 76 -4 68 32 42 36 C 34 58 -14 58 -24 38 C -38 42 -52 34 -50 18 Z" fill="#F9A8D4" stroke="#18181B" strokeWidth={7} strokeLinejoin="round" />
            <path d="M -18 -20 Q -4 -6 10 -20 M -22 10 Q 0 -2 24 12" fill="none" stroke="#18181B" strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      case 'question':
        return (
          <text
            x={0}
            y={46}
            textAnchor="middle"
            fontSize={165}
            fontWeight={900}
            fill="#FACC15"
            stroke="#18181B"
            strokeWidth={10}
            paintOrder="stroke"
            fontFamily="sans-serif"
            transform={`rotate(${wobble * 2})`}
          >
            ?
          </text>
        );
      case 'laptop':
        return (
          <g>
            <rect x={-72} y={-54} width={144} height={92} rx={10} fill="#334155" stroke="#18181B" strokeWidth={7} />
            <rect x={-58} y={-42} width={116} height={68} rx={4} fill="#38BDF8" />
            <polygon points="-92,38 92,38 110,62 -110,62" fill="#94A3B8" stroke="#18181B" strokeWidth={6} strokeLinejoin="round" />
          </g>
        );
      case 'mosquito':
        return (
          <g transform={`translate(${Math.sin(t * 16) * 14}, ${Math.cos(t * 12) * 12})`}>
            <ellipse cx={-12} cy={-26} rx={26} ry={10} fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth={3} transform={`rotate(${-25 + Math.sin(t * 50) * 20})`} />
            <ellipse cx={12} cy={-26} rx={26} ry={10} fill="rgba(255,255,255,0.85)" stroke="#18181B" strokeWidth={3} transform={`rotate(${25 - Math.sin(t * 50) * 20})`} />
            <ellipse cx={0} cy={0} rx={36} ry={14} fill="#18181B" />
            <circle cx={-34} cy={-4} r={12} fill="#18181B" />
            <line x1={-46} y1={-4} x2={-78} y2={6} stroke="#18181B" strokeWidth={5} strokeLinecap="round" />
            <circle cx={-38} cy={-6} r={3.5} fill="#EF4444" />
          </g>
        );
      case 'pillow':
        return (
          <g transform={`rotate(${wobble * 0.7})`}>
            <rect x={-78} y={-44} width={156} height={88} rx={30} fill="#FFFFFF" stroke="#18181B" strokeWidth={7} />
            <path d="M -38 -14 Q 0 10 38 -14" fill="none" stroke="#CBD5E1" strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <g transform={`translate(0, ${floatY})`}>
      {renderGraphic()}
      {label && !['phone', 'battery_low', 'clock', 'money'].includes(type) && (
        <g transform="translate(0, 126)">
          <rect x={-106} y={-24} width={212} height={46} rx={23} fill="#18181B" />
          <text x={0} y={8} textAnchor="middle" fontSize={23} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif">
            {label}
          </text>
        </g>
      )}
    </g>
  );
};
