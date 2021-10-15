import PropTypes from "prop-types";
import Search from "../../Icons/search";
import { useEffect, useState } from "react";
import { useDetectClickOutside } from "react-detect-click-outside";
import cx from "classnames";

export default function SearchFormHeaderDesktop({
  searchQuery,
  setSearchQuery,
  handleSearchFromSubmit,
  stickyMenu,
  isMobile,
}) {
  const [showSearchBox, setShowSearchBox] = useState(false);

  const handleShow = () => {
    setShowSearchBox(true);
  };

  const handleClose = () => {
    setShowSearchBox(false);
  };

  const ref = useDetectClickOutside({ onTriggered: handleClose });

  return (
    <form onSubmit={handleSearchFromSubmit}>
      {!isMobile ? (
        <div className={`relative`} ref={ref}>
          <span className="h-full cursor-pointer absolute inset-y-0 right-0 flex items-center">
            <div onClick={!showSearchBox ? handleShow : handleSearchFromSubmit}>
              <Search
                classes={cx(
                  stickyMenu ? "text-na-gray-dark" : "text-white",
                  " text-2xl"
                )}
              />
            </div>
          </span>
          <div
            className={`${
              !showSearchBox ? "w-12" : "w-56"
            } block pl-5 transition-all ease-in-out`}
          >
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className={cx(
                stickyMenu
                  ? "text-na-gray-dark placeholder-na-gray-dark border-na-gray-dark"
                  : "text-white placeholder-white border-white",
                !showSearchBox
                  ? "border-opacity-0 text-opacity-0 placeholder-opacity-0"
                  : "border-opacity-70 text-opacity-100 placeholder-opacity-100",
                "transition-opacity bg-transparent border-b text-sm w-full py-2"
              )}
            />
          </div>
        </div>
      ) : (
        <>
          <div className={`relative w-full block p-5 mt-3`}>
            <span className="cursor-pointer absolute right-5">
              <div
                onClick={handleSearchFromSubmit}
                className="p-5"
              >
                <Search classes="text-na-gray-dark text-2xl" />
              </div>
            </span>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="text-na-gray-dark placeholder-na-gray-dark bg-na-gray-light text-sm w-full p-6 rounded-md" />
          </div>
        </>
      )}
    </form>
  );
}

SearchFormHeaderDesktop.propTypes = {
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func,
  handleSearchFromSubmit: PropTypes.func,
};

SearchFormHeaderDesktop.defaultTypes = {
  searchQuery: "",
  setSearchQuery: () => null,
  handleSearchFromSubmit: () => null,
};
