import React from "react";

import translate from "../../utils/miscellaneous";
import { dictionary } from "../../translations";

export default function Copyright() {
  const curYear = new Date().getFullYear();
  const devYear = 2020;
  const yearsInText = curYear > devYear ? `${devYear} - ${curYear}` : devYear;

  return (
    <div className="flex items-center justify-center w-full text-center p-3 text-xs">
      <span className="opacity-50">© {yearsInText} </span>
      <div className="text-xxs tracking-tighter mx-2 opacity-30">//</div>
      <span className="opacity-50">{translate(dictionary.copyright)}</span>
      <a
        className="ml-1 opacity-50 hover:opacity-100 transition-opacity duration-200"
        href="https://ejdizains.lv"
        target="blank"
      >
        "EJdizains"
      </a>
    </div>
  );
}
