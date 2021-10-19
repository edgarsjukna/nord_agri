import { isEmpty } from "lodash";
import { sanitize } from "../../utils/sanitize";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import GrowingTips from "../../components/GrowingTips";
import LatestNews from "../../components/LatestNews";
import ContactForm from "../../components/Contacts";
import FullWithFrame from "../views/full-width-frame";
import LoacationMap from "../../components/Contacts/map";
import Social from "../../components/Social";
import { useEffect } from "react";
import scrollToHash from "../../utils/scrollToHash";

const Contacts = ({ page, news, growingTips }) => {
  if (isEmpty(page)) {
    return null;
  }

  useEffect(() => {
    scrollToHash(-64, 1000); // arguments: offset, duration, delay
  }, []);

  const __page = getTranslationIfExist(page);

  const contactFormStyles = {
    allInputClasses:
      "border border-gray-300 focus:border-gray-700 rounded-sm px-5",
    lineTextInputClasses: "h-14",
    textInputClasses: "h-40 max-h-60 pt-4",
    labelClasses: "mb-4 font-bold",
    errorInputClasses: "border-red-600 focus:border-red-600",
    errorTextClasses: "my-2 text-red-600 text-xs",
    buttonWrapper: "flex justify-start",
    button:
      "rounded-full bg-na-gray-dark text-white m-auto text-sm font-semibold px-8 py-3 uppercase mt-6",
    hasBeenSendMessage: "bg-na-green-light text-na-green-dark text-center",
  };

  return (
    <>
      <HeaderImage
        title={__page?.title}
        image={page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <div className="flex flex-col lg:flex-row flex-wrap w-full">
          <div
            className={
              "lg:pr-10 innerHtml pageContent grid lg:w-3/12"
              // grid-cols-1 grid-flow-row sm:grid-flow-col lg:grid-cols-1 lg:grid-flow-row grid-rows-5
            }
            dangerouslySetInnerHTML={{
              __html: sanitize(__page?.content),
            }}
          />
          <div className="relative w-full h-screen lg:h-auto lg:w-9/12">
            <div className="absolute h-full w-screen lg:w-full -ml-9 lg:ml-0 pt-2 pb-5">
              <LoacationMap />
            </div>
          </div>

          <div id="write" className="w-full pt-0 lg:pt-10 pb-10 lg:pb-14">
            <h2 className="text-center text-4xl font-semibold mt-6 lg:mt-0 mb-12">
              Write Us
            </h2>
            <ContactForm styles={contactFormStyles} />
          </div>
        </div>
      </FullWithFrame>

      <Social />

      {growingTips && (
        <GrowingTips data={growingTips} showFeatured={false} slidesToShow={5} />
      )}
      {news && <LatestNews data={news} showFeatured={false} slidesToShow={3} />}
    </>
  );
};

export default Contacts;
