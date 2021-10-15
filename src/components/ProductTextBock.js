import React from "react";
import { getTranslationIfExist } from "../utils/miscellaneous";
import { isEmpty } from "lodash";
import { sanitize } from "../utils/sanitize";
import cx from 'classnames'
// import styles from "../styles/ProductTextBock.module.css";

export default function ProductTextBock({ data, classNames }) {
  if (isEmpty(data)) {
    return <small>no data in product text block component</small>;
  }

  const translated = getTranslationIfExist(data);

  return (
    <div
      className={cx(
        classNames,
        "innerHtml textCard h-full text-base text-center text-na-green-dark bg-white py-4 px-10 flex justify-center flex-col w-full rounded-md"
        )}
    >
      <h2>{translated?.title}</h2>
      <div
        className="leading-relaxed"
        dangerouslySetInnerHTML={{
          __html: sanitize(translated.content)
        }}
      />
    </div>
  );
}
