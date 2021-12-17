import React from "react";
import { shrinkTextLength } from "../utils/miscellaneous";
import cx from "classnames";

export default function Title({ title, size, titleLength }) {
  return (
    <h3
      style={{ lineHeight: "1.3em" }}
      className={cx(
        size === "sm" &&
          cx(
            title.length > 50 ? "text-xl" : "text-2xl",
            "lg:text-base xl:text-lg"
          ),
        size === "md" && "text-2xl lg:text-2xl",
        size === "lg" && "text-4xl xl:text-5xl",
        "text-white px-6"
      )}
    >
      {shrinkTextLength(title, titleLength)}
    </h3>
  );
}
