import ResizeSensor from "css-element-queries/src/ResizeSensor";

import { noControls, Controls } from "../../lib";

export class CanvasController {
  public controls: Controls = noControls;

  protected disposed = false;

  private resizeSensor: ResizeSensor;

  constructor(
    protected canvas: HTMLCanvasElement,
    protected onArActiveChange: (arActive: boolean) => void,
  ) {
    this.resizeSensor = new ResizeSensor(canvas.parentElement!, () =>
      this.resizeCanvas(),
    );
  }

  public dispose(): void {
    this.disposed = true;
    this.resizeSensor.detach();
  }

  protected resizeCanvas(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;

    this.canvas.width = parent.clientWidth - 2;
    this.canvas.height = parent.clientHeight - 2;
  }
}
