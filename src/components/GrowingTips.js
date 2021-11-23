import React from "react";
import Slides from "./Slides";
import translate from "../utils/miscellaneous";
import { dictionary } from "../translations";
import { slugs } from "../../src/utils/slugs";
import cx from "classnames";

/**
 *
 * Preview: <GrowingTips data={growingTips} showFeatured={true} slidesToShow={5} />
 *
 */

export default function GrowingTips({
  data,
  showFeatured,
  slidesToShow,
  categoriesToShow,
  removeItemBySlug,
  classnames,
}) {
  return (
    <section className={cx(classnames ? classnames : "pt-10 pb-10")}>
      <h1 className="text-center text-4xl font-semibold pt-4 pb-6">
        {translate(dictionary.growingTips)}
      </h1>
      {/* <div className="pb-8"> */}
      <Slides
        data={data}
        paragraph
        parentSlug={slugs.growingTips.slug}
        showFeatured={showFeatured}
        slidesToShow={slidesToShow}
        categoriesToShow={categoriesToShow}
        autoplay={true}
        random={true}
        removeItemBySlug={removeItemBySlug}
      />
      {/* </div> */}
    </section>
  );
}
