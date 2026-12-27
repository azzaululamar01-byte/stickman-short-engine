import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {EpisodeData, Scene} from './types';
import {PALETTES} from './palettes';
import {StickmanSVG} from './components/StickmanSVG';
import {PropsSVG} from './components/PropsSVG';
import {Captions} from './components/Captions';

const SFX_FILES: Record<string, string> = {
  pop: 'sfx/pop.wav',
  whoosh: 'sfx/whoosh.wav',
  boom: 'sfx/boom.wav',
  ding: 'sfx/ding.wav',
};

const SceneCanvas: React.FC<{
  scene: Scene;
  sceneIndex: number;
  totalScenes: number;
  words: EpisodeData['words'];
  handle: string;
  globalSec: number;
}> = ({scene, sceneIndex, totalScenes, words, handle, globalSec}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pal = PALETTES[scene.palette] || PALETTES.cream;

  const sceneDurFrames = Math.max(1, Math.round((scene.end - scene.start) * fps));
  const progress = Math.min(1, frame / sceneDurFrames);

  const enter = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 180, mass: 0.7},
  });

  let camScale = 1;
  let camX = 0;
  let camY = 0;
  switch (scene.camera) {
    case 'zoom_in':
      camScale = interpolate(progress, [0, 1], [1.0, 1.1]);
      break;
    case 'zoom_out':
      camScale = interpolate(progress, [0, 1], [1.1, 1.0]);
      break;
    case 'pan_left':
      camScale = 1.05;
      camX = interpolate(progress, [0, 1], [24, -24]);
      break;
    case 'pan_right':
      camScale = 1.05;
      camX = interpolate(progress, [0, 1], [-24, 24]);
      break;
    case 'shake': {
      const decay = Math.max(0, 1 - frame / (fps * 0.65));
      camScale = 1.06;
      camX = Math.sin(frame * 1.9) * 18 * decay;
      camY = Math.cos(frame * 2.4) * 14 * decay;
      break;
    }
    default:
      camScale = 1.0 + progress * 0.02;
  }

  const isSpeaking =
    words.length > 0
      ? words.some((w) => globalSec >= w.start && globalSec <= w.end)
      : Math.sin(globalSec * 14) > 0;

  const hasChar2 = Boolean(scene.character2);
  const char1X = hasChar2 ? 320 : scene.prop !== 'none' ? 375 : 540;
  const char2X = 770;
  const charY = 1040;
  const propX = hasChar2 ? 540 : 770;
  const propY = hasChar2 ? 640 : 880;
  const charEnterScale = interpolate(enter, [0, 1], [0.92, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: pal.bg, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id={`dots-${scene.id}`} x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="3" fill={pal.dotColor} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill={`url(#dots-${scene.id})`} />
        <rect x="0" y="1310" width="1080" height="610" fill={pal.bgAccent} />
        <line x1="0" y1="1310" x2="1080" y2="1310" stroke={pal.ink} strokeWidth="6" opacity={pal.isDark ? 0.35 : 0.18} />
        {pal.isDark && <ellipse cx="540" cy="960" rx="440" ry="380" fill="rgba(255,255,255,0.06)" />}
      </svg>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: '50% 52%',
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
          {scene.prop !== 'none' && (
            <g transform={`translate(${propX}, ${propY}) scale(${interpolate(enter, [0, 1], [0.65, hasChar2 ? 0.95 : 1.15])})`}>
              <PropsSVG type={scene.prop} frame={frame} fps={fps} label={scene.propLabel} />
            </g>
          )}

          {/* SVG-native pivot scale (compatible with all headless Chromium builds) */}
          <g transform={`translate(${char1X}, ${charY}) scale(${charEnterScale}) translate(${-char1X}, ${-charY})`}>
            <StickmanSVG
              pose={scene.character.pose}
              expression={scene.character.expression}
              frame={frame}
              fps={fps}
              inkColor={pal.ink}
              isSpeaking={isSpeaking}
              accent={scene.character.accent ?? '#0EA5E9'}
              hair={scene.character.hair ?? 'tuft'}
              flip={scene.character.flip}
              scale={hasChar2 ? 1.12 : 1.32}
              x={char1X}
              y={charY}
            />
          </g>

          {scene.character2 && (
            <StickmanSVG
              pose={scene.character2.pose}
              expression={scene.character2.expression}
              frame={frame + 11}
              fps={fps}
              inkColor={pal.ink}
              isSpeaking={false}
              accent={scene.character2.accent ?? '#EF4444'}
              hair={scene.character2.hair ?? 'bald_shine'}
              flip={scene.character2.flip ?? true}
              scale={1.08}
              x={char2X}
              y={charY}
            />
          )}

          {scene.bubble && (
            <g transform={`translate(${hasChar2 ? 540 : 410}, ${hasChar2 ? 430 : 520}) scale(${interpolate(enter, [0, 1], [0.4, 1])})`}>
              <rect x={-280} y={-58} width={560} height={110} rx={36} fill="#FFFFFF" stroke="#18181B" strokeWidth={7} />
              <polygon points="-20,50 18,50 -6,86" fill="#FFFFFF" stroke="#18181B" strokeWidth={7} strokeLinejoin="round" />
              <rect x={-18} y={42} width={36} height={14} fill="#FFFFFF" />
              <text
                x={0}
                y={12}
                textAnchor="middle"
                fontSize={36}
                fontWeight={900}
                fill="#18181B"
                fontFamily='system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif'
              >
                {scene.bubble}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Top Safe-Zone Headline Badge */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            backgroundColor: pal.badgeBg,
            color: pal.badgeText,
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            padding: '14px 28px',
            borderRadius: 18,
            border: pal.isDark ? 'none' : '4px solid #18181B',
            boxShadow: '0 6px 0 rgba(0,0,0,0.22)',
            fontFamily: 'system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif',
            transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px)`,
          }}
        >
          {scene.badge}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: pal.muted,
            fontFamily: 'system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif',
          }}
        >
          {String(sceneIndex + 1).padStart(2, '0')}/{String(totalScenes).padStart(2, '0')}
        </div>
      </div>

      {handle && (
        <div
          style={{
            position: 'absolute',
            bottom: 245,
            left: 64,
            fontSize: 28,
            fontWeight: 800,
            color: pal.ink,
            opacity: 0.45,
            fontFamily: 'system-ui, "Liberation Sans", "Noto Sans", Arial, sans-serif',
          }}
        >
          {handle}
        </div>
      )}

      <Captions words={words} currentSec={globalSec} highlightColor={pal.highlight} fallbackText={scene.narration} />
    </AbsoluteFill>
  );
};

export const StickmanShort: React.FC<EpisodeData> = (props) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const globalSec = frame / fps;
  const totalProgress = Math.min(100, (frame / Math.max(1, durationInFrames)) * 100);

  return (
    <AbsoluteFill style={{backgroundColor: '#111827'}}>
      {props.audioFile ? <Audio src={staticFile(props.audioFile)} /> : null}

      {props.scenes.map((scene, idx) => {
        const from = Math.round(scene.start * fps);
        const to = idx === props.scenes.length - 1 ? durationInFrames : Math.round(props.scenes[idx + 1].start * fps);
        const dur = Math.max(1, to - from);
        const sfxFile = props.enableSfx && scene.sfx && scene.sfx !== 'none' ? SFX_FILES[scene.sfx] : undefined;

        return (
          <Sequence key={scene.id} from={from} durationInFrames={dur}>
            <SceneCanvas
              scene={scene}
              sceneIndex={idx}
              totalScenes={props.scenes.length}
              words={props.words}
              handle={props.handle}
              globalSec={globalSec}
            />
            {sfxFile ? <Audio src={staticFile(sfxFile)} volume={0.35} /> : null}
          </Sequence>
        );
      })}

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${totalProgress}%`,
          height: 12,
          backgroundColor: '#FACC15',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        }}
      />
    </AbsoluteFill>
  );
};
