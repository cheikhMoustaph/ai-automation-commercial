import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Scene01_Hook } from './scenes/Scene01_Hook';
import { Scene02_Problem } from './scenes/Scene02_Problem';
import { Scene03_Solution } from './scenes/Scene03_Solution';
import { Scene04_Features } from './scenes/Scene04_Features';
import { Scene05_Results } from './scenes/Scene05_Results';
import { Scene06_CTA } from './scenes/Scene06_CTA';
import { Subtitle } from './components/Subtitle';
import { AudioLayer } from './components/AudioLayer';
import { SCENES } from './constants/config';
import { C } from './constants/colors';

export const AICommercial: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bgDeep }}>
      <Sequence from={SCENES.HOOK.from} durationInFrames={SCENES.HOOK.duration + 15}>
        <Scene01_Hook />
      </Sequence>

      <Sequence from={SCENES.PROBLEM.from} durationInFrames={SCENES.PROBLEM.duration + 15}>
        <Scene02_Problem />
      </Sequence>

      <Sequence from={SCENES.SOLUTION.from} durationInFrames={SCENES.SOLUTION.duration + 15}>
        <Scene03_Solution />
      </Sequence>

      <Sequence from={SCENES.FEATURES.from} durationInFrames={SCENES.FEATURES.duration + 15}>
        <Scene04_Features />
      </Sequence>

      <Sequence from={SCENES.RESULTS.from} durationInFrames={SCENES.RESULTS.duration + 15}>
        <Scene05_Results />
      </Sequence>

      <Sequence from={SCENES.CTA.from} durationInFrames={SCENES.CTA.duration}>
        <Scene06_CTA />
      </Sequence>

      {/* Subtitles — always on top of visuals */}
      <Subtitle />

      {/* Audio — voiceover + background music + SFX */}
      <AudioLayer />
    </AbsoluteFill>
  );
};

// Keep legacy export for backward compat
export const MyComposition = AICommercial;
