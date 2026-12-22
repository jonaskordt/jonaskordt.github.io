import React from "react";

import { YouTubeEmbedProps } from "./youtube-embed.props";

const containerStyle: React.CSSProperties = {
  height: 0,
  // 16:9
  paddingBottom: "56.25%",
  position: "relative",
  width: "100%",
};

const iframeStyle: React.CSSProperties = {
  height: "100%",
  left: 0,
  position: "absolute",
  top: 0,
  width: "100%",
};

export const YouTubeEmbed: React.FC<YouTubeEmbedProps> = (props) => {
  const { id, appendSrc = "", ...rest } = props;

  return (
    <div style={containerStyle} {...rest}>
      <iframe
        src={`https://www.youtube.com/embed/${id}${appendSrc}`}
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={iframeStyle}
      />
    </div>
  );
};
