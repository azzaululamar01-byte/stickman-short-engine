import React from 'react';
import {WordTiming} from '../types';

type Props = {
  words: WordTiming[];
  currentSec: number;
  highlightColor: string;
  fallbackText?: string;
};

const CHUNK_SIZE = 4;

export const Captions: React.FC<Props> = ({
  words,
  currentSec,
  highlightColor,
  fallbackText,
}) => {
  if (!words || words.length === 0) {
    if (!fallbackText) return null;
    return (
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 120,
          bottom: 340,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.88)',
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.25,
            padding: '18px 28px',
            borderRadius: 22,
            textAlign: 'center',
            fontFamily: 'system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif',
            border: '4px solid #111827',
            boxShadow: '0 8px 0 rgba(0,0,0,0.22)',
          }}
        >
          {fallbackText}
        </div>
      </div>
    );
  }

  let activeIdx = words.findIndex((w) => currentSec >= w.start && currentSec <= w.end + 0.08);
  if (activeIdx === -1) {
    for (let i = words.length - 1; i >= 0; i--) {
      if (currentSec > words[i].end && currentSec - words[i].end < 0.7) {
        activeIdx = i;
        break;
      }
    }
  }
  if (activeIdx === -1) return null;

  const chunkStart = Math.floor(activeIdx / CHUNK_SIZE) * CHUNK_SIZE;
  const chunk = words.slice(chunkStart, chunkStart + CHUNK_SIZE);

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 112,
        bottom: 340,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '14px 18px',
        pointerEvents: 'none',
      }}
    >
      {chunk.map((item, idx) => {
        const globalIdx = chunkStart + idx;
        const isActive = globalIdx === activeIdx;
        return (
          <span
            key={`${item.word}-${globalIdx}`}
            style={{
              display: 'inline-block',
              fontFamily: 'system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif',
              fontSize: isActive ? 68 : 58,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              color: isActive ? highlightColor : '#FFFFFF',
              WebkitTextStroke: '11px #111827',
              paintOrder: 'stroke fill',
              transform: isActive ? 'scale(1.08) translateY(-4px)' : 'scale(1)',
              textShadow: '0 6px 0 rgba(0,0,0,0.45)',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
