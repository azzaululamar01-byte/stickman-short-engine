import React from 'react';
import {Expression, Pose} from '../types';

type Props = {
  pose: Pose;
  expression: Expression;
  frame: number;
  fps: number;
  inkColor: string;
  isSpeaking: boolean;
  accent?: string;
  hair?: 'none' | 'tuft' | 'bald_shine' | 'spiky';
  flip?: boolean;
  scale?: number;
  x?: number;
  y?: number;
};

type LimbCoords = {
  lElbow: [number, number];
  lHand: [number, number];
  rElbow: [number, number];
  rHand: [number, number];
  lKnee: [number, number];
  lFoot: [number, number];
  rKnee: [number, number];
  rFoot: [number, number];
  headTilt: number;
  bodyLean: number;
  bodyOffsetY: number;
};

const POSES: Record<Pose, LimbCoords> = {
  idle: {
    lElbow: [-42, 65], lHand: [-46, 130],
    rElbow: [42, 65], rHand: [46, 130],
    lKnee: [-24, 210], lFoot: [-30, 290],
    rKnee: [24, 210], rFoot: [30, 290],
    headTilt: 0, bodyLean: 0, bodyOffsetY: 0,
  },
  explain: {
    lElbow: [-55, 58], lHand: [-88, 12],
    rElbow: [55, 58], rHand: [95, 22],
    lKnee: [-26, 210], lFoot: [-32, 290],
    rKnee: [26, 210], rFoot: [34, 290],
    headTilt: -4, bodyLean: 0, bodyOffsetY: -2,
  },
  point_right: {
    lElbow: [-40, 65], lHand: [-52, 125],
    rElbow: [58, 30], rHand: [122, 14],
    lKnee: [-28, 210], lFoot: [-38, 290],
    rKnee: [28, 210], rFoot: [40, 290],
    headTilt: 6, bodyLean: 5, bodyOffsetY: 0,
  },
  point_up: {
    lElbow: [-40, 72], lHand: [-44, 130],
    rElbow: [52, 8], rHand: [72, -78],
    lKnee: [-24, 210], lFoot: [-30, 290],
    rKnee: [26, 210], rFoot: [32, 290],
    headTilt: -6, bodyLean: -2, bodyOffsetY: -4,
  },
  shrug: {
    lElbow: [-58, 38], lHand: [-92, 0],
    rElbow: [58, 38], rHand: [92, 0],
    lKnee: [-26, 210], lFoot: [-34, 290],
    rKnee: [26, 210], rFoot: [34, 290],
    headTilt: 8, bodyLean: 0, bodyOffsetY: -5,
  },
  panic_arms: {
    lElbow: [-64, -10], lHand: [-92, -92],
    rElbow: [64, -10], rHand: [92, -92],
    lKnee: [-32, 204], lFoot: [-56, 286],
    rKnee: [32, 204], rFoot: [56, 286],
    headTilt: 0, bodyLean: 0, bodyOffsetY: -8,
  },
  facepalm: {
    lElbow: [-40, 68], lHand: [-44, 128],
    rElbow: [58, 12], rHand: [12, -55],
    lKnee: [-22, 210], lFoot: [-28, 290],
    rKnee: [24, 210], rFoot: [32, 290],
    headTilt: 14, bodyLean: 4, bodyOffsetY: 6,
  },
  run: {
    lElbow: [-58, 42], lHand: [-92, 8],
    rElbow: [48, 52], rHand: [78, 92],
    lKnee: [-48, 198], lFoot: [-86, 268],
    rKnee: [46, 190], rFoot: [24, 282],
    headTilt: 10, bodyLean: 16, bodyOffsetY: -10,
  },
  hold_phone: {
    lElbow: [-40, 66], lHand: [-44, 124],
    rElbow: [54, 52], rHand: [62, -4],
    lKnee: [-24, 210], lFoot: [-30, 290],
    rKnee: [24, 210], rFoot: [30, 290],
    headTilt: 8, bodyLean: 3, bodyOffsetY: 2,
  },
  think: {
    lElbow: [-42, 62], lHand: [14, 52],
    rElbow: [46, 46], rHand: [18, -28],
    lKnee: [-22, 210], lFoot: [-28, 290],
    rKnee: [24, 210], rFoot: [32, 290],
    headTilt: -8, bodyLean: -2, bodyOffsetY: 0,
  },
  fall_back: {
    lElbow: [-64, 10], lHand: [-102, -42],
    rElbow: [62, 18], rHand: [108, -20],
    lKnee: [-18, 212], lFoot: [-46, 288],
    rKnee: [36, 200], rFoot: [78, 266],
    headTilt: -18, bodyLean: -18, bodyOffsetY: 14,
  },
};

export const StickmanSVG: React.FC<Props> = ({
  pose,
  expression,
  frame,
  fps,
  inkColor,
  isSpeaking,
  accent = '#0EA5E9',
  hair = 'tuft',
  flip = false,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const t = frame / fps;
  const p = POSES[pose];

  const breath = Math.sin(t * 3.1) * 4;
  const armWave =
    pose === 'panic_arms'
      ? Math.sin(t * 28) * 14
      : pose === 'explain' || pose === 'shrug'
      ? Math.sin(t * 6.5) * 9
      : pose === 'run'
      ? Math.sin(t * 18) * 18
      : Math.sin(t * 2.4) * 3;
  const legBounce = pose === 'run' ? Math.sin(t * 18) * 26 : 0;

  const blinkCycle = t % 3.2;
  const isBlinking =
    expression !== 'shocked' &&
    expression !== 'panic' &&
    blinkCycle > 3.03 &&
    blinkCycle < 3.17;

  const talkOpen = isSpeaking ? Math.abs(Math.sin(t * 22)) : 0;

  const headCx = 0;
  const headCy = -64;
  const headR = 56;
  const shoulderY = 6;
  const hipY = 132;
  const strokeW = 11;
  const faceInk = '#18181B';

  const lHandX = p.lHand[0] - (pose === 'panic_arms' ? armWave * 0.5 : 0);
  const lHandY = p.lHand[1] + armWave;
  const rHandX = p.rHand[0] + (pose === 'panic_arms' ? armWave * 0.5 : 0);
  const rHandY = p.rHand[1] - (pose === 'explain' ? armWave * 0.8 : armWave);

  const lFootX = p.lFoot[0] + legBounce;
  const rFootX = p.rFoot[0] - legBounce;

  const renderEyes = () => {
    if (isBlinking) {
      return (
        <>
          <line x1={-24} y1={headCy - 4} x2={-8} y2={headCy - 4} stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
          <line x1={8} y1={headCy - 4} x2={24} y2={headCy - 4} stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    }

    switch (expression) {
      case 'shocked':
      case 'panic':
        return (
          <>
            <circle cx={-18} cy={headCy - 6} r={11} fill="#FFFFFF" stroke={faceInk} strokeWidth={4.5} />
            <circle cx={-18} cy={headCy - 6} r={3.8} fill={faceInk} />
            <circle cx={18} cy={headCy - 6} r={11} fill="#FFFFFF" stroke={faceInk} strokeWidth={4.5} />
            <circle cx={18} cy={headCy - 6} r={3.8} fill={faceInk} />
            <path
              d={`M ${44} ${headCy - 28 + Math.sin(t * 9) * 3} Q ${53} ${headCy - 12} ${44} ${headCy - 6} Q ${35} ${headCy - 12} ${44} ${headCy - 28} Z`}
              fill="#38BDF8"
              stroke={faceInk}
              strokeWidth={2.5}
            />
          </>
        );
      case 'smug':
        return (
          <>
            <line x1={-28} y1={headCy - 16} x2={-8} y2={headCy - 12} stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
            <line x1={8} y1={headCy - 16} x2={28} y2={headCy - 22} stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
            <circle cx={-17} cy={headCy - 5} r={4.8} fill={faceInk} />
            <circle cx={17} cy={headCy - 5} r={4.8} fill={faceInk} />
          </>
        );
      case 'angry':
        return (
          <>
            <line x1={-29} y1={headCy - 21} x2={-7} y2={headCy - 11} stroke={faceInk} strokeWidth={5.5} strokeLinecap="round" />
            <line x1={29} y1={headCy - 21} x2={7} y2={headCy - 11} stroke={faceInk} strokeWidth={5.5} strokeLinecap="round" />
            <circle cx={-17} cy={headCy - 3} r={5} fill={faceInk} />
            <circle cx={17} cy={headCy - 3} r={5} fill={faceInk} />
            <path d={`M 26 ${headCy - 38} l 6 6 m 0 -6 l -6 6`} stroke="#EF4444" strokeWidth={4} strokeLinecap="round" />
          </>
        );
      case 'tired':
      case 'deadpan':
        return (
          <>
            <line x1={-27} y1={headCy - 10} x2={-8} y2={headCy - 10} stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />
            <line x1={8} y1={headCy - 10} x2={27} y2={headCy - 10} stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={-17} cy={headCy - 3} r={4} fill={faceInk} />
            <circle cx={17} cy={headCy - 3} r={4} fill={faceInk} />
            {expression === 'tired' && (
              <>
                <path d={`M -25 ${headCy + 5} Q -17 ${headCy + 9} -9 ${headCy + 5}`} fill="none" stroke="#64748B" strokeWidth={3} strokeLinecap="round" />
                <path d={`M 9 ${headCy + 5} Q 17 ${headCy + 9} 25 ${headCy + 5}`} fill="none" stroke="#64748B" strokeWidth={3} strokeLinecap="round" />
              </>
            )}
          </>
        );
      case 'confused':
        return (
          <>
            <line x1={-26} y1={headCy - 19} x2={-8} y2={headCy - 14} stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />
            <path d={`M 8 ${headCy - 14} Q 18 ${headCy - 25} 28 ${headCy - 16}`} fill="none" stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={-17} cy={headCy - 4} r={5} fill={faceInk} />
            <circle cx={17} cy={headCy - 4} r={7} fill="#FFFFFF" stroke={faceInk} strokeWidth={3.5} />
            <circle cx={17} cy={headCy - 4} r={3} fill={faceInk} />
          </>
        );
      case 'happy':
      case 'idea':
        return (
          <>
            <path d={`M -25 ${headCy - 4} Q -17 ${headCy - 16} -9 ${headCy - 4}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 9 ${headCy - 4} Q 17 ${headCy - 16} 25 ${headCy - 4}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />
            {expression === 'idea' && (
              <g transform={`translate(0, ${headCy - 86 + Math.sin(t * 7) * 4})`}>
                <circle cx={0} cy={0} r={14} fill="#FACC15" stroke={faceInk} strokeWidth={3.5} />
                <line x1={0} y1={-24} x2={0} y2={-32} stroke="#FACC15" strokeWidth={4.5} strokeLinecap="round" />
                <line x1={20} y1={-14} x2={27} y2={-20} stroke="#FACC15" strokeWidth={4.5} strokeLinecap="round" />
                <line x1={-20} y1={-14} x2={-27} y2={-20} stroke="#FACC15" strokeWidth={4.5} strokeLinecap="round" />
              </g>
            )}
          </>
        );
      default:
        return (
          <>
            <circle cx={-17} cy={headCy - 5} r={5.2} fill={faceInk} />
            <circle cx={17} cy={headCy - 5} r={5.2} fill={faceInk} />
          </>
        );
    }
  };

  const renderMouth = () => {
    if (talkOpen > 0.35 && expression !== 'deadpan') {
      const h = 6 + talkOpen * 13;
      return <ellipse cx={0} cy={headCy + 20} rx={expression === 'shocked' || expression === 'panic' ? 11 : 12} ry={h} fill={faceInk} />;
    }

    switch (expression) {
      case 'happy':
      case 'idea':
        return <path d={`M -16 ${headCy + 16} Q 0 ${headCy + 34} 16 ${headCy + 16}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />;
      case 'smug':
        return <path d={`M -14 ${headCy + 22} Q 4 ${headCy + 28} 18 ${headCy + 12}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />;
      case 'shocked':
        return <ellipse cx={0} cy={headCy + 21} rx={9} ry={12} fill={faceInk} />;
      case 'panic':
        return <path d={`M -18 ${headCy + 22} Q -9 ${headCy + 12} 0 ${headCy + 22} Q 9 ${headCy + 32} 18 ${headCy + 20}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />;
      case 'angry':
        return <path d={`M -16 ${headCy + 26} Q 0 ${headCy + 12} 16 ${headCy + 26}`} fill="none" stroke={faceInk} strokeWidth={5} strokeLinecap="round" />;
      case 'confused':
        return <path d={`M -12 ${headCy + 23} Q 0 ${headCy + 17} 12 ${headCy + 23}`} fill="none" stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />;
      case 'tired':
      case 'deadpan':
        return <line x1={-15} y1={headCy + 22} x2={15} y2={headCy + 22} stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />;
      default:
        return <path d={`M -12 ${headCy + 19} Q 0 ${headCy + 26} 12 ${headCy + 19}`} fill="none" stroke={faceInk} strokeWidth={4.5} strokeLinecap="round" />;
    }
  };

  const renderHair = () => {
    if (hair === 'tuft') {
      return (
        <path
          d={`M -12 ${headCy - headR + 4} Q -18 ${headCy - headR - 22} -2 ${headCy - headR - 14} Q 6 ${headCy - headR - 28} 18 ${headCy - headR - 6}`}
          fill="none"
          stroke={faceInk}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    }
    if (hair === 'spiky') {
      return (
        <path
          d={`M -26 ${headCy - headR + 10} L -18 ${headCy - headR - 18} L -6 ${headCy - headR - 2} L 6 ${headCy - headR - 22} L 18 ${headCy - headR - 2} L 28 ${headCy - headR - 14} L 30 ${headCy - headR + 12}`}
          fill={faceInk}
          stroke={faceInk}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      );
    }
    if (hair === 'bald_shine') {
      return (
        <path
          d={`M -30 ${headCy - 30} Q -18 ${headCy - 42} -6 ${headCy - 38}`}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth={5}
          strokeLinecap="round"
        />
      );
    }
    return null;
  };

  return (
    <g
      transform={`translate(${x}, ${y + p.bodyOffsetY + breath}) scale(${flip ? -scale : scale}, ${scale}) rotate(${p.bodyLean}, 0, ${hipY})`}
    >
      <ellipse cx={0} cy={300 - p.bodyOffsetY - breath} rx={68} ry={14} fill="rgba(0,0,0,0.14)" />

      <path d={`M 0 ${hipY} L ${p.lKnee[0]} ${p.lKnee[1]} L ${lFootX} ${p.lFoot[1]}`} fill="none" stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 0 ${hipY} L ${p.rKnee[0]} ${p.rKnee[1]} L ${rFootX} ${p.rFoot[1]}`} fill="none" stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round" />

      <line x1={0} y1={shoulderY} x2={0} y2={hipY} stroke={inkColor} strokeWidth={strokeW + 1} strokeLinecap="round" />

      {accent && (
        <path
          d={`M -8 ${shoulderY + 2} L 8 ${shoulderY + 2} L 12 ${shoulderY + 58} L 0 ${shoulderY + 72} L -12 ${shoulderY + 58} Z`}
          fill={accent}
          stroke={inkColor}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      )}

      <path d={`M 0 ${shoulderY + 8} L ${p.lElbow[0]} ${p.lElbow[1]} L ${lHandX} ${lHandY}`} fill="none" stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 0 ${shoulderY + 8} L ${p.rElbow[0]} ${p.rElbow[1]} L ${rHandX} ${rHandY}`} fill="none" stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round" />

      {pose === 'hold_phone' && (
        <g transform={`translate(${rHandX + 10}, ${rHandY - 12}) rotate(-10)`}>
          <rect x={-16} y={-28} width={32} height={54} rx={6} fill="#18181B" stroke={inkColor} strokeWidth={3} />
          <rect x={-12} y={-22} width={24} height={40} rx={3} fill="#38BDF8" />
        </g>
      )}

      <g transform={`rotate(${p.headTilt}, ${headCx}, ${shoulderY})`}>
        <circle cx={headCx} cy={headCy} r={headR} fill="#FFFFFF" stroke={inkColor} strokeWidth={7.5} />
        {renderHair()}
        {renderEyes()}
        {renderMouth()}
      </g>
    </g>
  );
};
