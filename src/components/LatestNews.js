import React from "react";
import Slides from "./Slides";
import Button from "./Button";
import translate from "../utils/miscellaneous";
import { dictionary } from "../translations";
import { slugs } from "../../src/utils/slugs";
import cx from "classnames";

/**
 *
 * Preview: <LatestNews data={news} showFeatured={false} slidesToShow={3} />
 *
 */

export default function LatestNews({
  data,
  showFeatured,
  slidesToShow,
  removeItemBySlug,
  classnames,
}) {
  return (
    <section className={cx(classnames ? classnames : "pt-10")}>
      <h1 className="text-center text-4xl font-semibold pt-4 pb-6">
        {translate(dictionary.latestNews)}
      </h1>
      <Slides
        data={data}
        parentSlug={slugs.news.slug}
        showFeatured={showFeatured}
        slidesToShow={slidesToShow}
        removeItemBySlug={removeItemBySlug}
      />
      <div className="pb-8">
        <Button href={`/${slugs.news.slug}/`}>
          {translate(dictionary.allNews)}
        </Button>
      </div>
    </section>
  );
}
