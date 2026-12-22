import { Animation } from "./animation";
import { CanvasController } from "./canvas-controller";
import { Classifai3D, Classifai3DControls } from "./classifai-3d";
import { SphereDots } from "./sphere-dots";
import { TransparentPlanes } from "./transparent-planes";

export const canvasControllers: {
  [projectId: string]: typeof CanvasController | undefined;
} = {
  planes: TransparentPlanes,
  classifai3D: Classifai3D,
  animation: Animation,
  sphereDots: SphereDots,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const customControls: { [projectId: string]: React.FC<any> } = {
  classifai3D: Classifai3DControls,
};
