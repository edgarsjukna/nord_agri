import React from "react";
import moment from "moment";
import cx from "classnames";

export default function Date({ date, classnames }) {
  if (date === undefined) {
    return null;
  }

  return (
    <p className={cx(classnames ? classnames : "text-white text-xs mt-4")}>
      {moment(date).format("MMMM Do YYYY")}
    </p>
  );
}
