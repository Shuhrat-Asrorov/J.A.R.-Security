import * as React from "react";

const TelegramColorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}>
    <path
      fill="#26A5E4"
      d="M256 496c132.548 0 240-107.452 240-240S388.548 16 256 16 16 123.452 16 256s107.452 240 240 240"
    ></path>
    <path
      fill="#fff"
      d="m405 139-51 243c-4 17-14 21-28 13l-78-58-38 37c-4 4-8 8-16 8l6-80 146-132c6-6-1-9-9-3L157 286l-76-24c-17-5-17-17 4-25l297-115c14-5 27 3 23 17"
    ></path>
  </svg>
);

export default TelegramColorIcon;
