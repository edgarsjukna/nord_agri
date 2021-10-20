import { useState } from "react";
import ChildArrow from "../child-arrow";
import { isEmpty } from "lodash";
import Link from "next/link";
import cx from "classnames";

const DropdownChilds = ({ items }) => {
  const [show, setShow] = useState(false);
  // const [show, setShow] = useState(true);
  // const [showChildrens, setShowChildrens] = useState(true);

  const handleShow = () => {
    setShow(!show);
  };

  return (
    <>
      <ChildArrow
        visible={!isEmpty(items)}
        position={show}
        handleShow={handleShow}
        height={"12px"}
        width={"12px"}
        color={"text-na-gray-dark"}
        classNames={
          "border-l absolute top-3 right-0 cursor-pointer my-2 py-5 px-8"
        }
      />
      {show && !isEmpty(items) && (
        <ul className="text-base font-normal text-white py-4 pl-10 bg-na-gray-dark">
          {items?.map((item) => (
            <li
              key={item?.node?.id}
              className="py-3 relative whitespace-nowrap"
            >
              <Link href={item?.node?.path}>
                <a
                  // style={{ fontSize: "0.85em" }}
                  className="py-2 inline-block"
                >
                  {item?.node?.label}
                </a>
              </Link>
            </li>
            // showChildrens && !isEmpty(item?.node?.childItems?.edges) && "xxx"
          ))}
        </ul>
      )}
    </>
  );
};
export default DropdownChilds;
