import { useState } from "react";
import ChildArrow from "../child-arrow";
import { isEmpty } from "lodash";
import Link from "next/link";

const DropdownChilds = ({ items }) => {
  // const [show, setShow] = useState(false);
  const [show, setShow] = useState(true);
  const [showIcon] = useState(false);

  const handleShow = () => {
    setShow(!show);
  };

  return (
    <>
      {showIcon && (
        <ChildArrow
          visible={!isEmpty(items)}
          position={show}
          handleShow={handleShow}
          height={"9px"}
          width={"9px"}
          color={"text-na-green-dark"}
          classNames={"absolute top-0 right-0 cursor-pointer py-2 px-4"}
        />
      )}
      {show && (
        <ul>
          {!isEmpty(items)
            ? items?.map((item) => (
                <li
                  key={item?.node?.id}
                  className="relative whitespace-nowrap hover:bg-na-green-light hover:bg-opacity-40 hover:text-na-green-dark-darker-1"
                >
                  <Link href={item?.node?.path}>
                    <a
                      style={{ fontSize: "0.85em" }}
                      className="font-normal ml-3 pl-3 pr-6 py-1 inline-block"
                    >
                      {item?.node?.label}
                    </a>
                  </Link>
                </li>
              ))
            : null}
        </ul>
      )}
    </>
  );
};
export default DropdownChilds;
