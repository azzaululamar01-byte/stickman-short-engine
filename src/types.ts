export type Expression =
  | 'neutral'
  | 'happy'
  | 'shocked'
  | 'smug'
  | 'angry'
  | 'tired'
  | 'confused'
  | 'panic'
  | 'deadpan'
  | 'idea';

export type Pose =
  | 'idle'
  | 'explain'
  | 'point_right'
  | 'point_up'
  | 'shrug'
  | 'panic_arms'
  | 'facepalm'
  | 'run'
  | 'hold_phone'
  | 'think'
  | 'fall_back';

export type PropType =
  | 'none'
  | 'phone'
  | 'coffee'
  | 'clock'
  | 'money'
  | 'lamp'
  | 'warning'
  | 'lightbulb'
  | 'fire'
  | 'ghost'
  | 'battery_low'
  | 'door'
  | 'brain'
  | 'question'
  | 'laptop'
  | 'mosquito'
  | 'pillow';

export type PaletteName =
  | 'cream'
  | 'yellow'
  | 'dark'
  | 'blue'
  | 'red'
  | 'mint';

export type CameraMove =
  | 'static'
  | 'zoom_in'
  | 'zoom_out'
  | 'pan_left'
  | 'pan_right'
  | 'shake';

export type SfxName = 'none' | 'pop' | 'whoosh' | 'boom' | 'ding';

export type WordTiming = {
  word: string;
  start: number;
  end: number;
};

export type CharacterConfig = {
  pose: Pose;
  expression: Expression;
  /** Optional accent color for collar/tie, e.g. "#0EA5E9" */
  accent?: string;
  /** Optional hair style to keep recurring hero identity */
  hair?: 'none' | 'tuft' | 'bald_shine' | 'spiky';
  /** Horizontal flip */
  flip?: boolean;
};

export type Scene = {
  id: number;
  start: number;
  end: number;
  /** Short punchy headline at top (2-4 words) */
  badge: string;
  /** Exact spoken line for this scene (used by Colab aligner) */
  narration: string;
  palette: PaletteName;
  camera: CameraMove;
  sfx?: SfxName;
  character: CharacterConfig;
  /** Optional second stickman for freak dialogues / encounters */
  character2?: CharacterConfig;
  prop: PropType;
  /** Optional short label inside floating speech/callout bubble */
  bubble?: string;
  /** Optional short badge label on prop */
  propLabel?: string;
};

export type EpisodeData = {
  title: string;
  episodeId: string;
  fps: number;
  durationSec: number;
  /** File relative to public/, e.g. "audio/ep01_clean.mp3". Leave "" for silent preview */
  audioFile: string;
  enableSfx: boolean;
  /** Recurring handle watermark */
  handle: string;
  scenes: Scene[];
  words: WordTiming[];
};
