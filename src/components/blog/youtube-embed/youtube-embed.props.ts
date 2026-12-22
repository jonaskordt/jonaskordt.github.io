import { HTMLAttributes } from "react";

export interface YouTubeEmbedProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  /** Appended to the URL of the video, e.g. "?start=2". */
  appendSrc?: string;
}
