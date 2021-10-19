// import { useRouter } from "next/router";
import { isEmpty } from "lodash";
import { sanitize } from "../../utils/sanitize";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import GrowingTips from "../../components/GrowingTips";
import LatestNews from "../../components/LatestNews";
import Social from "../../components/Social";
import FullWithFrame from "./full-width-frame";
// import { imageOptions } from "../../utils/page-options";

const PostView = ({ post, news, growingTips }) => {
  if (isEmpty(post)) {
    return null;
  }
  // const router = useRouter();
  const __post = getTranslationIfExist(post);
  return (
    <>
      <HeaderImage
        title={__post?.title}
        paragraph={post?.acfGrowingTipsParagraph?.paragraph}
        date={post?.date}
        image={post?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-lg"}>
        <article
          className="innerHtml mx-auto leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: sanitize(__post?.content),
          }}
        />
      </FullWithFrame>
      <Social />

      {/* <FullWithFrame mt={"mt-2"} > */}
      {/* </FullWithFrame> */}

      {growingTips && (
        <GrowingTips
          data={growingTips}
          showFeatured={false}
          slidesToShow={5}
          removeItemBySlug={post?.slug}
        />
      )}
      {/* <div className="bg-na-gray-light"> */}
      {news && (
        <LatestNews
          data={news}
          showFeatured={false}
          slidesToShow={5}
          removeItemBySlug={post?.slug}
        />
      )}
      {/* </div> */}
    </>
  );
};

export default PostView;
