import Link from "next/link";
import DropdownChilds from "./dropdown-childs";
import NavSearch from "../../../Search/nav-search";

export default function MenuItems({ menuItems, slug, stickyMenu }) {
  return (
    <div className="bg-white sticky flex flex-col">
      <ul className="flex flex-col w-full mx-auto">
        {/* <HeaderLogo stickyMenu={stickyMenu} /> */}
        {menuItems.map((item, index) => (
          <li
            className={"group inline-block relative border-b last:border-b-0"}
            key={item?.node?.id}
          >
            <Link href={item?.node?.path}>
              <a className="text-lg text-na-gray-dark pl-10 py-8 mr-24 flex items-center">
                {item?.node?.label}
              </a>
            </Link>
            <DropdownChilds items={item?.node?.childItems?.edges} />
          </li>
        ))}
      </ul>
      <div>{<NavSearch slug={slug} stickyMenu={true} isMobile={true} />}</div>
    </div>
  );
}
