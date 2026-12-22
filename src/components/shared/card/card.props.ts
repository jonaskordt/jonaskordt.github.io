import { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** A route of this website. */
  to?: string;
  /** Any other URL. */
  link?: string;
  /** Where to open the `link`. Defaults to a new tab. */
  target?: string;
  displaySoonTag?: boolean;
  clickCallback?: () => void;
}
