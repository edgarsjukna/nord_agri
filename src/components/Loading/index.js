import PropTypes from "prop-types";
import cx from "classnames";

const Loading = ({
  classes,
  contentColorClass,
  showSpinner,
  visible,
  hasVisibilityToggle,
  message,
  showMessage
}) => {
  return (
    <div
      className={cx(classes, { invisible: !visible && hasVisibilityToggle })}
    >
      <div className="inline-flex rounded-md ml-1">
        <div
          className={cx(
            contentColorClass,
            "inline-flex items-center border border-transparent leading-6 rounded-md hover:bg-rose-500 focus:border-rose-700 active:bg-rose-700 transition ease-in-out duration-150"
          )}
        >
          {showSpinner ? (
            <svg
              className={cx(
                contentColorClass,
                "animate-spin -ml-1 mr-2 h-4 w-4"
              )}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className={cx("opacity-40 stroke-current", "spinnerColor")}
                cx="12"
                cy="12"
                r="10"
                strokeWidth="4"
              />
              <path
                className={cx("opacity-80 fill-current", "spinnerColor")}
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : null}
          {showMessage ? message : null}
        </div>
      </div>
    </div>
  );
};

Loading.propTypes = {
  classes: PropTypes.string,
  spinnerColor: PropTypes.string,
  contentColorClass: PropTypes.string,
  message: PropTypes.string,
  showMessage: PropTypes.bool,
  showSpinner: PropTypes.bool,
  visible: PropTypes.bool,
  hasVisibilityToggle: PropTypes.bool
};

Loading.defaultProps = {
  classes: "",
  spinnerColor: "text-green-600",
  contentColorClass: "text-gray-600 font-semibold text-base",
  message: "Loading...",
  showMessage: true,
  showSpinner: false,
  visible: false,
  hasVisibilityToggle: true
};

export default Loading;
