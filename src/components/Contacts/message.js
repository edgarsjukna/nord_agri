import { useEffect, useState } from "react";
import cx from "classnames";

export default function Message({ responseMsg, setResponseMsg, styles }) {
  useEffect(() => {
    // message exists. Display the message and hide after 5 secs
    const timer = setTimeout(() => {
      setResponseMsg("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [responseMsg]); // executes every time `message` changes. Adjust as needed
  console.log(styles);
  return (
    <div>
      <div
        className={cx(
          !responseMsg
            ? "opacity-0 max-h-0 p-0 mb-0"
            : "opacity-100 h-auto p-4 mb-12",
          "overflow-hidden transition-all rounded-sm",
          styles
        )}
      >
        {responseMsg}
      </div>
    </div>
  );
}
