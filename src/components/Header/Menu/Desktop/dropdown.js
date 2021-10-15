import { isEmpty } from "lodash";
import Link from "next/link";
import cx from "classnames";
import DropdownChilds from "./dropdown-childs";

const Dropdown = ({ items }) => {
  return (
    <>
      {!isEmpty(items) && (
        <div className="hidden absolute group-hover:block bg-white text-sm font-normal text-na-black shadow-lg rounded-md">
          <ul className="py-3">
            {items.map((item) => (
              <li
                className="font-semibold relative whitespace-nowrap cursor-pointer"
                key={item?.node?.id}
              >
                <div className="hover:bg-na-green-light hover:bg-opacity-50 hover:text-na-green-dark-darker-1">
                  {/* <span className="absolute hidden hover:block w-2 h-full bg-na-green-light" /> */}
                  <Link href={item?.node?.path}>
                    <a
                      className={cx(
                        // !isEmpty(item?.node?.childItems?.edges)
                        //   ? "pr-12"
                        //   : "pr-7",
                        "pr-6 pl-6 py-3 inline-block"
                      )}
                    >
                      {item?.node?.label}
                    </a>
                  </Link>
                </div>
                <DropdownChilds items={item?.node?.childItems?.edges} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Dropdown;
