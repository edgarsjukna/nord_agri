import { isEmpty } from "lodash";
import Link from "next/link";
import Arrow from "../arrow";
import Dropdown from "./dropdown";
import NavSearch from "../../../Search/nav-search";
import cx from "classnames";
import NordAgriLogo from "../../../Icons/na-logo";

const MenuItems = ({ menuItems, stickyMenu, slug }) => {
  return (
    <nav
      style={{ boxShadow: stickyMenu ? "0px 5px 45px rgba(0,0,0,0.5)" : "" }}
      className={cx(
        stickyMenu ? "bg-white" : "",
        "fixed z-30 right-1/2 transform translate-x-1/2 top-0 w-full font-semibold"
      )}
    >
      <div
        className={cx(
          stickyMenu
            ? "px-8 py-1"
            : "px-8 py-6 border-b border-white border-opacity-25",
          "relative transition-all max-w-screen-xl flex justify-between items-center mx-auto"
        )}
      >
        <div className="md:relative absolute top-0 left-0 p-8 md:p-0">
          <Link href={"/"}>
            <a>
              <NordAgriLogo
                className={cx(
                  stickyMenu ? "text-na-gray-dark" : "text-white",
                  "fill-current"
                )}
                width={stickyMenu ? 140 : 183}
                height={50}
              />
            </a>
          </Link>
        </div>
        <div className="flex items-center">
          <ul className="">
            {isEmpty(menuItems) ? (
              <div className="bg-red-400 text-white">
                {locale.toUpperCase()} menu itams not found
              </div>
            ) : (
              menuItems.map((item) => (
                <li
                  className={"group inline-block relative"}
                  key={item?.node?.id}
                >
                  <Link href={item?.node?.path}>
                    <a
                      className={cx(
                        stickyMenu ? "text-na-gray-dark" : "text-white",
                        "pl-6 py-4 flex items-center"
                      )}
                    >
                      {item?.node?.label}
                      <Arrow
                        items={item?.node?.childItems?.edges}
                        stickyMenu={stickyMenu}
                      />
                    </a>
                  </Link>
                  <Dropdown items={item?.node?.childItems?.edges} />
                </li>
              ))
            )}
          </ul>
          <div>{<NavSearch slug={slug} stickyMenu={stickyMenu} />}</div>
        </div>
      </div>
    </nav>
  );
};

export default MenuItems;
