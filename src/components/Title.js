import React from "react";
import { shrinkTextLength } from "../utils/miscellaneous";

export default function Title({ title, size, titleLength }) {
  let textSize = "";

  if (size === "sm") {
    textSize = "text-lg lg:text-base xl:text-lg";
  } else if (size === "md") {
    textSize = "text-xl lg:text-2xl";
  } else if (size === "lg") {
    textSize = "text-4xl xl:text-5xl";
  }

  return (
    <h3 style={{ lineHeight: "1.3em" }} className={`${textSize} text-white px-6`}>
      {shrinkTextLength(title, titleLength)}
    </h3>
  );
}
