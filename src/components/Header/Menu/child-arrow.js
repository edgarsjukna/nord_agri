import cx from 'classnames'
import ArrowWhite from "../../Icons/arrow-white";

const ChildArrow = ({ visible, position, handleShow, height, width, color, classNames }) => {
  return (
    <>
      {visible && (
        <div
          onClick={handleShow}
          style={{ marginTop: ".05rem" }}
          className={classNames}
        >
          <span
            className={cx(
              position && "rotate-180",
              color,
              "block p-2 fill-current transform duration-500 transition-transform"
            )}
          >
            <ArrowWhite width={width} height={height} />
          </span>
        </div>
      )}
    </>
  );
};

export default ChildArrow;