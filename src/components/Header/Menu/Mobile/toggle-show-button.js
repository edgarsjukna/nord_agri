import CloseMenuIcon from "../../../../components/Icons/menu/close-menu-icon";
import ShowMenuIcon from "../../../../components/Icons/menu/show-menu-icon";
import cx from "classnames";

export default function ToggleShowButton({ toggleMenu, showMenu, stickyMenu }) {
  return (
    <div
      className="flex items-center justify-end p-5 pr-6 cursor-pointer"
      onClick={toggleMenu}
    >
      {!showMenu ? (
        <div className={cx(!stickyMenu && "text-white")}>
          <ShowMenuIcon width={40} height={40} />
        </div>
      ) : (
        <div className="">
          <CloseMenuIcon width={40} height={40} />
        </div>
      )}
    </div>
  );
}
