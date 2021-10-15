import { isEmpty } from "lodash";
import cx from 'classnames'
import ArrowWhite from "../../Icons/arrow-white";

const Arrow = ({ items, stickyMenu }) => {
  return (
    <>
      {!isEmpty(items) && (
        <span
          className={cx(
            stickyMenu ? "text-na-gray-dark" : "text-white",
            "fill-current transform duration-500 transition-transform group-hover:-rotate-180 ml-1"
          )}
        >
          <ArrowWhite width="9px" height="9px" />
        </span>
      )}
    </>
  );
};

export default Arrow;