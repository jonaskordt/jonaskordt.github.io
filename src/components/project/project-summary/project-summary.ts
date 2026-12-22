import styled from "styled-components";

import { mediaQuery } from "../../../theme";

export const ProjectSummary = styled.p`
  font-size: 20px;
  grid-area: 2 / 2 / span 1 / span 1;
  line-height: 30px;
  min-height: 0;
  overflow: hidden;
  text-align: justify;

  ${mediaQuery("mediumScreens")} {
    grid-area: 2 / 1 / span 1 / span 2;
  }

  ${mediaQuery("hugeScreens")} {
    margin-right: 350px;
  }
`;
