import React from "react";
import cx from "classnames";
import PropTypes from "prop-types";

export default function FullWithFrame({
  children,
  maxWidth,
  textSize,
  topClasses,
  botClasses,
}) {
  return (
    <div
      className={cx(
        maxWidth,
        textSize,
        topClasses ? topClasses : "pt-10",
        botClasses ? botClasses : "pb-6",
        "mx-auto w-full px-9 sm:px-14"
      )}
    >
      {children}
    </div>
  );
}

FullWithFrame.propTypes = {
  maxWidth: PropTypes.string,
  textSize: PropTypes.string,
};

FullWithFrame.defaultProps = {
  maxWidth: "",
  textSize: "text-base",
};

// import React from "react";
// import cx from "classnames";
// import PropTypes from "prop-types";

// export default function FullWithFrame({ children, maxWith }) {
//   return (
//     <div
//       className={" "}
//     >
//       {children}
//     </div>
//   );
// }

// // FullWithFrame.propTypes = {
// //   maxWidth: PropTypes.string,
// //   textSize: PropTypes.string
// // };

// // FullWithFrame.defaultProps = {
// //   maxWidth: "max-w-screen-xl",
// //   textSize: "text-sm"
// // };
