import { Composition, Folder, Still } from "remotion";
import { BiscuitDemo } from "./demo/BiscuitDemo";
import { WhatIfVanished } from "./full/WhatIfVanished";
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
    <Folder name="Thumbnails">
      <Still id="Thumb-Alone" component={ThumbAlone} width={1920} height={1080} />
      <Still id="Thumb-Billion" component={ThumbBillion} width={1920} height={1080} />
      <Still id="Thumb-NotAlone" component={ThumbNotAlone} width={1920} height={1080} />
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
