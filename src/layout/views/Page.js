import { useEffect } from "react";
import { isEmpty } from "lodash";
import { sanitize } from "../../utils/sanitize";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import GrowingTips from "../../components/GrowingTips";
import FullWithFrame from "../views/full-width-frame";
import Social from "../../../src/components/Social";
import cx from "classnames";
import scrollToHash from "../../utils/scrollToHash";

const Page = ({ page, news, growingTips, classnames }) => {
  if (isEmpty(page)) {
    return null;
  }

  useEffect(() => {
    scrollToHash(-64, 1000); // arguments: offset, duration, delay
  }, []);

  const __page = getTranslationIfExist(page);
  return (
    <>
      <HeaderImage
        title={__page?.title}
        image={page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-lg"}>
        <article className="mb-1 leading-relaxed pb-8">
          <div
            // className={innerHtmlStyles.innerHtml}
            style={{ fontSize: "0.95rem" }}
            className={cx(classnames, "innerHtml  leading-relaxed")}
            dangerouslySetInnerHTML={{
              __html: sanitize(__page?.content),
            }}
          />
        </article>
      </FullWithFrame>

      <Social />

      {growingTips && (
        <GrowingTips data={growingTips} showFeatured={false} slidesToShow={5} />
      )}
    </>
  );
};

export default Page;
