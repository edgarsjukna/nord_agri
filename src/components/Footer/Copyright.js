import React from "react";

import translate from "../../utils/miscellaneous";
import { dictionary } from "../../translations";

export default function Copyright() {
  const curYear = new Date().getFullYear();
  const devYear = 2020;
  const yearsInText = curYear > devYear ? `${devYear} - ${curYear}` : devYear;

  return (
    <div className="w-full text-center p-3 text-xs">
      <span className="block sm:inline-block opacity-50 pb-1">
        © {yearsInText}{" "}
      </span>
      <span className="hidden sm:inline-block opacity-50 pr-1">,</span>
      <div className="inline-block">
        <span className="opacity-50">{translate(dictionary.copyright)}</span>
        <a
          className="ml-1 opacity-50 hover:opacity-100 transition-opacity duration-200"
          href="https://ejdizains.lv"
          target="blank"
        >
          "EJdizains"
        </a>
      </div>
    </div>
  );
}
