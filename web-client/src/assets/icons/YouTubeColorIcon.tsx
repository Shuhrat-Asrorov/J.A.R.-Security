import * as React from "react";

const YouTubeColorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}>
    <path
      fill="#F03"
      d="M396 104H116c-50.81 0-92 41.19-92 92v120c0 50.81 41.19 92 92 92h280c50.81 0 92-41.19 92-92V196c0-50.81-41.19-92-92-92"
    ></path>
    <path
      fill="#fff"
      d="M216 177c-10-6-22 1-22 13v132c0 12 12 19 22 13l112-66c10-6 10-20 0-26z"
    ></path>
  </svg>
);

export default YouTubeColorIcon;
