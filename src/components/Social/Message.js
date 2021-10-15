import { useEffect, useState } from "react";
import cx from "classnames";

export default function Message({ responseMsg, setResponseMsg }) {
  useEffect(() => {
    // message exists. Display the message and hide after 5 secs
    const timer = setTimeout(() => {
      setResponseMsg("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [responseMsg]); // executes every time `message` changes. Adjust as needed

  return (
    <div
      className={cx(
        !responseMsg ? "opacity-0 max-h-0 p-0 mb-0" : "opacity-100 h-auto p-5",
        "font-semibold overflow-hidden transition-all text-white text-center rounded-md"
      )}
    >
      <span className="border border-white border-opacity-40 text-sm rounded-sm px-4 py-2 uppercase">
        {responseMsg}
      </span>
    </div>
  );
}
