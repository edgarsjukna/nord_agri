import { useState } from "react";
import Link from "next/link";
import cx from "classnames";
import NordAgriLogo from "../../../Icons/na-logo";
import ToggleShowButton from "./toggle-show-button";
import Dropdown from "./dropdown";
// import Arrow from "../arrow";
// import Dropdown from "./dropdown";
// import DropdownChilds from "./dropdown-childs";
// import NavSearch from "../../../Search/nav-search";
// import HeaderLogo from "../header-logo";

const MenuItemsMobile = ({ menuItems, stickyMenu, slug }) => {
  // const [showMenu, setShowMenu] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const logoWhiteLargeStyle = "text-white my-8";
  const logoGreenSmallStyle = "text-na-gray-dark my-1";

  return (
    <nav
      style={{ boxShadow: stickyMenu ? "0px 5px 45px rgba(0,0,0,0.5)" : "" }}
      className={cx(
        stickyMenu && "bg-white",
        showMenu && "bg-white overflow-auto h-screen",
        "fixed z-20 right-0 left-0 top-0 w-full font-semibold"
      )}
    >
      <div
        className={cx(
          // stickyMenu ? "h-auto" : "h-28",
          "border-b border-white border-opacity-25",
          "h-auto relative max-w-screen-xl flex justify-between items-center mx-auto"
        )}
      >
        <div className={(cx(stickyMenu ? "py-4 " : "py-7"), "pl-7")}>
          <Link href={"/"}>
            <a>
              <NordAgriLogo
                className={cx(
                  !stickyMenu
                    ? logoWhiteLargeStyle
                    : showMenu
                    ? logoWhiteLargeStyle
                    : logoGreenSmallStyle,
                  showMenu && "text-na-gray-dark",
                  "ml-1 fill-current transition-all"
                )}
                width={stickyMenu ? (showMenu ? 183 : 140) : 183}
                height={50}
              />
            </a>
          </Link>
        </div>
        <ToggleShowButton
          showMenu={showMenu}
          toggleMenu={toggleMenu}
          stickyMenu={stickyMenu}
        />
      </div>
      {showMenu && (
        <Dropdown menuItems={menuItems} stickyMenu={stickyMenu} slug={slug} />
      )}
    </nav>
  );
};

export default MenuItemsMobile;
