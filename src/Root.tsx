import { Composition, Folder, Still } from "remotion";
import { Cast8 } from "./ep08/Cast8";
import { Style2Test, TEST_FRAMES30 } from "./style2/TestClip";
import { Style3Test, CLIP2_FRAMES30 } from "./style2/TestClip2";
import { WhatIf1985, EP9_FRAMES, FPS9 } from "./ep09/WhatIf1985";
import { WhatIfTimeTravel, EP8_FRAMES, FPS8 as FPS_EP8 } from "./ep08/WhatIfTimeTravel";
import { BiscuitDemo } from "./demo/BiscuitDemo";
import { WhatIfVanished } from "./full/WhatIfVanished";
import { Banner, BannerGuides, ProfilePicture } from "./channel/Branding";
import { CastLineup } from "./ep02/CastLineup";
import { WhatIfBlackout } from "./ep02/WhatIfBlackout";
import { WhatIfAging } from "./ep03/WhatIfAging";
import { WhatIfHearThoughts } from "./ep04/WhatIfHearThoughts";
import { WhatIfRewind } from "./ep05/WhatIfRewind";
import { WhatIfNoSleep, EP6_FRAMES, FPS6 } from "./ep06/WhatIfNoSleep";
import { SHORT5_FRAMES, ShortRewind } from "./ep05/ShortRewind";
import { SHORT6_1_FRAMES, ShortNoSleep, FPS_S1 } from "./ep06/ShortNoSleep";
import { SHORT7_FRAMES, ShortBillion, FPS7 } from "./ep07/ShortBillion";
import { SHORT8_FRAMES, ShortBillion2, FPS8 } from "./ep07/ShortBillion2";
import { S1P1_FRAMES, LastGuard1, FPS_S1P1 } from "./shorts-s1/LastGuard1";
import { S2P1_FRAMES, TextsTomorrow1, FPS_S2P1 } from "./shorts-s2/TextsTomorrow1";
import { S2P2_FRAMES, TextsTomorrow2, FPS_S2P2 } from "./shorts-s2/TextsTomorrow2";
import { S2P3A_FRAMES, S2P3B_FRAMES, TextsTomorrow3A, TextsTomorrow3B, FPS_S2P3 } from "./shorts-s2/TextsTomorrow3";
import { S3P1_FRAMES, ThreeRules1, FPS_S3P1 } from "./shorts-s3/ThreeRules1";
import { EP10_FRAMES, ThreeRules10, FPS10 } from "./ep10/ThreeRules10";
import { VIDEO_FRAMES as EP5_FRAMES } from "./ep05/cues";
import { VIDEO_FRAMES as EP4_FRAMES } from "./ep04/cues";
import { SHORT4_FRAMES, ShortThoughts } from "./ep04/ShortThoughts";
import { ThumbHeardThat } from "./ep04/Thumbnails4";
import { ThumbDidYouHear, ThumbSwitchedOff } from "./ep02/Thumbnails2";
import { ThumbSameFace } from "./ep03/Thumbnails3";
import { SHORT_FRAMES, ShortAging } from "./ep03/ShortAging";
import { SHORT1_FRAMES, ShortVanished } from "./shorts/ShortVanished";
import { SHORT2_FRAMES, ShortBlackout } from "./shorts/ShortBlackout";
import { ThumbAlone, ThumbBillion, ThumbBillion2, ThumbNotAlone } from "./full/Thumbnails";
import { Blueprint } from "./tests/Blueprint";
import { NeonNoir } from "./tests/NeonNoir";
import { PaperCut } from "./tests/PaperCut";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="WhatIf-Everyone-Vanished"
      component={WhatIfVanished}
      durationInFrames={13186}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="WhatIf-Stopped-Aging"
      component={WhatIfAging}
      durationInFrames={10505}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition id="WhatIf-Time-Travel" component={WhatIfTimeTravel} durationInFrames={EP8_FRAMES} fps={FPS_EP8} width={1920} height={1080} />
    <Composition id="WhatIf-1985" component={WhatIf1985} durationInFrames={EP9_FRAMES} fps={FPS9} width={1920} height={1080} />
    <Composition id="Style3-Test" component={Style3Test} durationInFrames={CLIP2_FRAMES30 * 2} fps={60} width={1920} height={1080} />
    <Composition id="Style2-Test" component={Style2Test} durationInFrames={TEST_FRAMES30 * 2} fps={60} width={1920} height={1080} />
    <Still id="Ep8-Cast" component={Cast8} width={1920} height={1080} />
    <Composition id="WhatIf-No-Sleep" component={WhatIfNoSleep} durationInFrames={EP6_FRAMES} fps={FPS6} width={1920} height={1080} />
    <Composition id="WhatIf-Rewind-Time" component={WhatIfRewind} durationInFrames={EP5_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WhatIf-Hear-Thoughts" component={WhatIfHearThoughts} durationInFrames={EP4_FRAMES} fps={30} width={1920} height={1080} />
    <Composition
      id="Short-Stopped-Aging"
      component={ShortAging}
      durationInFrames={SHORT_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="Short-Rewind-Time" component={ShortRewind} durationInFrames={SHORT5_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Short-No-Sleep-1" component={ShortNoSleep} durationInFrames={SHORT6_1_FRAMES} fps={FPS_S1} width={1080} height={1920} />
    <Composition id="Short-Billion-1" component={ShortBillion} durationInFrames={SHORT7_FRAMES} fps={FPS7} width={1080} height={1920} />
    <Composition id="S3-ThreeRules-1" component={ThreeRules1} durationInFrames={S3P1_FRAMES} fps={FPS_S3P1} width={1080} height={1920} />
    <Composition id="WhatIf-ThreeRules" component={ThreeRules10} durationInFrames={EP10_FRAMES} fps={FPS10} width={1920} height={1080} />
    <Composition id="S2-Texts-2" component={TextsTomorrow2} durationInFrames={S2P2_FRAMES} fps={FPS_S2P2} width={1080} height={1920} />
    <Composition id="S2-Texts-3A" component={TextsTomorrow3A} durationInFrames={S2P3A_FRAMES} fps={FPS_S2P3} width={1080} height={1920} />
    <Composition id="S2-Texts-3B" component={TextsTomorrow3B} durationInFrames={S2P3B_FRAMES} fps={FPS_S2P3} width={1080} height={1920} />
    <Composition id="S2-Texts-1" component={TextsTomorrow1} durationInFrames={S2P1_FRAMES} fps={FPS_S2P1} width={1080} height={1920} />
    <Composition id="S1-LastGuard-1" component={LastGuard1} durationInFrames={S1P1_FRAMES} fps={FPS_S1P1} width={1080} height={1920} />
    <Composition id="Short-Billion-2" component={ShortBillion2} durationInFrames={SHORT8_FRAMES} fps={FPS8} width={1080} height={1920} />
    <Composition id="Short-Hear-Thoughts" component={ShortThoughts} durationInFrames={SHORT4_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Short-Last-Person" component={ShortVanished} durationInFrames={SHORT1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Short-Internet-Blackout" component={ShortBlackout} durationInFrames={SHORT2_FRAMES} fps={30} width={1080} height={1920} />
    <Composition
      id="WhatIf-Internet-Blackout"
      component={WhatIfBlackout}
      durationInFrames={16694}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="Ep02">
      <Still id="Ep02-Cast" component={CastLineup} width={1920} height={1080} />
    </Folder>
    <Folder name="Channel">
      <Still id="Profile-Picture" component={ProfilePicture} width={800} height={800} />
      <Still id="Banner" component={Banner} width={2560} height={1440} />
      <Still id="Banner-Guides" component={BannerGuides} width={2560} height={1440} />
    </Folder>
    <Folder name="Thumbnails">
      <Still id="Thumb-Alone" component={ThumbAlone} width={1920} height={1080} />
      <Still id="Thumb-Billion" component={ThumbBillion} width={1920} height={1080} />
      <Still id="Thumb-NotAlone" component={ThumbNotAlone} width={1920} height={1080} />
      <Still id="Thumb2-SwitchedOff" component={ThumbSwitchedOff} width={1920} height={1080} />
      <Still id="Thumb2-DidYouHear" component={ThumbDidYouHear} width={1920} height={1080} />
      <Still id="Thumb3-SameFace" component={ThumbSameFace} width={1920} height={1080} />
      <Still id="Thumb4-HeardThat" component={ThumbHeardThat} width={1920} height={1080} />
      <Still id="Thumb-Billion-v2" component={ThumbBillion2} width={1920} height={1080} />
    </Folder>
    <Folder name="Demos">
      <Composition
        id="Demo-Biscuit"
        component={BiscuitDemo}
        durationInFrames={764}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
    <Folder name="Style-tests">
      <Composition
        id="StyleA-PaperCut"
        component={PaperCut}
        durationInFrames={468}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StyleB-Blueprint"
        component={Blueprint}
        durationInFrames={468}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StyleC-NeonNoir"
        component={NeonNoir}
        durationInFrames={468}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
    </>
  );
};
