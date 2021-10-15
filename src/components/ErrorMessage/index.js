import PropTypes from "prop-types";
import cx from "classnames";
import { isEmpty } from "lodash";

const ErrorMessage = ({ text, classes }) => {
  if (isEmpty(text)) {
    return null;
  }

  return (
    <div className={cx("", classes)} role="alert">
      <p>{text}</p>
    </div>
  );
};

ErrorMessage.propTypes = {
  text: PropTypes.string,
  classes: PropTypes.string
};

export default ErrorMessage;
