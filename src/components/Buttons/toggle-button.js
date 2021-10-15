import { useEffect, useState } from "react";
import cx from "classnames";

export default function ToggleButton({ value, count, handleFilterCategories }) {
  const [toggleFilter, setToggleFilter] = useState(false);

  useEffect(() => {
    handleFilterCategories(toggleFilter, value);
  }, [toggleFilter]);

  const handleActive = (event) => {
    event.preventDefault();
    setToggleFilter(!toggleFilter);
  };

  return (
    <a
      type="submit"
      value={value}
      onClick={handleActive}
      className={cx(
        "flex items-center mx-1 lg:mx-0 py-2 text-sm lg:text-sm text-na-gray-dark focus:outline-none rounded-md cursor-pointer",
        !toggleFilter ? "" : "font-bold"
      )}
    >
      <span className="flex-shrink-0 pr-2">
        {!toggleFilter ? (
          <img src={"cb-0.svg"} alt="unchecked" width="17" height="17" />
        ) : (
          <img src={"cb-1.svg"} alt="checked" width="17" height="17" />
        )}
      </span>

      <div className="block">
        {value}
        {count && (
          <span style={{ fontSize: "0.85em" }} className={"ml-1"}>
            ({count})
          </span>
        )}
      </div>
    </a>
  );
}
