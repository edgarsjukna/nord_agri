import { isEmpty } from "lodash";
import React, { useState, useEffect } from "react";
// import FullWithFrame from "../layout/views/full-width-frame";
import ProductCategory from "./Images/ProductCategory";
import ProductTextBock from "./ProductTextBock";
import cx from "classnames";
import Button from "./Button";

export default function ProductCategories({
  data,
  columns,
  hideTextBlock,
  children,
}) {
  const pageChildrens =
    !isEmpty(data?.pageChildrens?.children) &&
    data?.pageChildrens?.children?.nodes;

  const [textPos, setTextPos] = useState(false);
  const [textStyle, setTextStyle] = useState("");
  const [gridStyle, setGridStyle] = useState("");

  useEffect(() => {
    switch (columns) {
      case 2:
        setTextPos(1);
        setGridStyle("grid grid-cols-1 lg:grid-cols-2");
        setTextStyle("lg:col-start-1 lg:col-end-3");
        break;
      case 3:
        setTextPos(3);
        setGridStyle("grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3");
        break;
      default:
        setTextPos(0);
    }
  }, []);

  return (
    // <section className="flex flex-wrap flex-col lg:flex-row justify-center px-9 md:px-9 lg:px-8 py-4 lg:py-6">
    <section className={cx(gridStyle, "gap-6 sm:gap-10")}>
      {/* <ProductTextBock data={data?.page} classNames="flex 2xl:hidden w-full" /> */}
      {pageChildrens &&
        // pageChild?.id !== "cG9zdDozNDM=" &&
        pageChildrens.map((pageChild, index) => (
          <React.Fragment key={pageChild?.id}>
            {pageChild?.id !== "cG9zdDozNDM=" && (
              <ProductCategory data={pageChild} />
            )}
            {index === pageChildrens.length - 1 && !hideTextBlock && (
              <div className={textStyle}>
                <ProductTextBock data={data?.page} />
              </div>
            )}
          </React.Fragment>
        ))}
      {children}
    </section>
  );
}
