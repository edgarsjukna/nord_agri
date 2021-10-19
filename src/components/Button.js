import React from "react";
import Link from "next/link";
import cx from "classnames";

export default function Button({
  href,
  children,
  topClasses,
  botClasses,
  classNames,
}) {
  return (
    <div className="flex justify-center">
      <Link href={href}>
        <a
          className={cx(
            // topClasses ? topClasses : "mt-6",
            // botClasses ? botClasses : "mb-6",
            "rounded-full bg-na-green-dark text-white text-sm font-semibold px-8 py-3 uppercase m-6",
            classNames && classNames
          )}
        >
          {children}
        </a>
      </Link>
    </div>
  );
}
