import React from 'react';
import {Composition} from 'remotion';
import {StickmanShort} from './StickmanShort';
import {EpisodeData} from './types';
import defaultEpisodeJson from '../episodes/ep01_contoh.json';

const defaultEpisode = defaultEpisodeJson as unknown as EpisodeData;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StickmanShort"
      component={StickmanShort}
      durationInFrames={Math.ceil((defaultEpisode.durationSec || 48) * (defaultEpisode.fps || 30))}
      fps={defaultEpisode.fps || 30}
      width={1080}
      height={1920}
      defaultProps={defaultEpisode}
      calculateMetadata={({props}) => {
        const fps = props.fps || 30;
        const maxSceneEnd =
          props.scenes && props.scenes.length > 0
            ? Math.max(...props.scenes.map((s) => s.end))
            : 48;
        const totalSec = props.durationSec > 0 ? props.durationSec : maxSceneEnd;
        return {
          fps,
          durationInFrames: Math.max(30, Math.ceil(totalSec * fps)),
          width: 1080,
          height: 1920,
        };
      }}
    />
  );
};
