import Layout from "../../../src/layout";
import Social from "../../../src/components/Social";
import client from "../../../src/utils/apollo-client";
import { useEffect, useState } from "react";
import { getTranslationIfExist } from "../../../src/utils/miscellaneous";
import {
  GET_PARRENT_TRANSLATION_URI,
  GET_PRODUCT_NATURAL_PEAT,
} from "../../../src/queries";
import GrowingTips from "../../../src/components/GrowingTips";
import { slugs } from "../../../src/utils/slugs";
import HeaderImage from "../../../src/components/Images/HeaderImage";
import { isEmpty } from "lodash";
import { sanitize } from "../../../src/utils/sanitize";
import translate from "../../../src/utils/miscellaneous";
import { dictionary } from "../../../src/translations";
import Image from "next/image";
import { shrinkTextLength } from "../../../src/utils/miscellaneous";
import H3Green from "../../../src/components/Headings/H3Green";
// import Moisture from "../../../.backup/Specifications/moisture";
// import PHLevel from "../../../.backup/Specifications/ec-level";
// import ECLevel from "../../../.backup/Specifications/ph-level";
// import Sizes from "../../../.backup/Specifications/sizes";
import ThumbnailRowPeat from "../../../src/components/Images/ThumbnailRowPeat";
import FullWithFrame from "../../../src/layout/views/full-width-frame";
// import scrollToHash from "../../../src/utils/scrollToHash";

export default function NaturalPeat({ data }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // scrollToHash(-100); // arguments: offset, duration, delay
  }, []);

  const hendleShow = () => {
    setShow(!show);
  };

  if (isEmpty(data)) {
    return <div>No data recaived</div>;
  }

  const __page = getTranslationIfExist(data?.page);

  const Specification = ({ children, title, value }) => {
    return (
      <div className="flex items-center text-sm leading-relaxed sm:flex-col sm:text-center lg:flex-row lg:text-left lg:w-auto my-4">
        {children}
        <div className="ml-5 sm:ml-0 lg:ml-5">
          <h4 className="font-bold text-sm uppercase">{title}</h4>
          <p>{value}</p>
        </div>
      </div>
    );
  };

  return (
    <Layout data={data}>
      <HeaderImage
        title={__page?.title}
        image={data?.page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <article className={"text-sm mx-auto leading-relaxed mb-6"}>
          <div
            className="innerHtml text-base leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: sanitize(__page?.content),
            }}
          />
          <section className="bg-na-gray-light rounded-md p-10 my-10">
            <h3 className="font-bold text-base uppercase pb-6">
              {__page?.acfNaturalPeat?.rppHeader}
            </h3>
            <div className="flex flex-col md:flex-row items-start">
              <div className="flex-none">
                <Image
                  src={__page?.acfNaturalPeat?.rppImage?.sourceUrl}
                  alt={__page?.acfNaturalPeat?.rppHeader}
                  width={130}
                  height={90}
                />
              </div>
              <div className="innerHtml flex-grow pl-1 md:pl-8 pt-2">
                <div
                  dangerouslySetInnerHTML={{
                    __html: sanitize(
                      shrinkTextLength(
                        __page?.acfNaturalPeat?.rppHeaderBody,
                        show ? 0 : 390,
                        false
                      )
                    ),
                  }}
                />
              </div>
            </div>
            <div className="flex justify-left">
              <button
                className="w-36 rounded-full bg-na-gray-dark text-white text-sm font-semibold px-8 py-3 uppercase mt-6"
                onClick={hendleShow}
              >
                {show
                  ? translate(dictionary.close)
                  : translate(dictionary.readMore)}
              </button>
            </div>
          </section>

          <section>
            <H3Green>{__page?.acfNaturalPeat?.specifications}</H3Green>
          </section>

          <section className="flex flex-col sm:flex-row justify-between mt-4 mb-8">
            <Specification
              title={__page?.acfNaturalPeat?.bagSizes?.heading}
              value={__page?.acfNaturalPeat?.bagSizes?.value}
            >
              {/* <Sizes className="w-16 h-16" /> */}
              <Image
                src="/icons/ico-size.svg"
                alt={"Size"}
                width={75}
                height={75}
              />
            </Specification>

            <Specification
              title={__page?.acfNaturalPeat?.moisture?.heading}
              value={__page?.acfNaturalPeat?.moisture?.value}
            >
              {/* <Moisture className="w-16 h-16" /> */}
              <Image
                src="/icons/ico-hum.svg"
                alt={"Moisture"}
                width={75}
                height={75}
              />
            </Specification>

            <Specification
              title={__page?.acfNaturalPeat?.phLevel?.heading}
              value={__page?.acfNaturalPeat?.phLevel?.value}
            >
              {/* <ECLevel className="w-16 h-16" /> */}
              <Image
                src="/icons/ico-ec.svg"
                alt={"ECLevel"}
                width={75}
                height={75}
              />
            </Specification>

            <Specification
              title={__page?.acfNaturalPeat?.ecLevel?.heading}
              value={__page?.acfNaturalPeat?.ecLevel?.value}
            >
              {/* <PHLevel className="w-16 h-16" /> */}
              <Image
                src="/icons/ico-ph.svg"
                alt={"PH Level"}
                width={75}
                height={75}
              />
            </Specification>
          </section>

          <section>
            <H3Green>{__page?.acfNaturalPeat?.naturalWhitePeat}</H3Green>
          </section>

          <section className="flex flex-row flex-wrap mt-6">
            {data?.products?.children?.nodes.map((product, index) => (
              <ThumbnailRowPeat
                key={product?.id}
                title={product?.title}
                slug={product?.slug}
                fractionSize={product?.acfProducts?.peatFractionSize}
                image={product?.acfFeaturedImage}
                // size={"medium_large"}
              />
            ))}
          </section>
        </article>
      </FullWithFrame>
      <Social />
      <GrowingTips
        categoriesToShow={data?.page?.acfCategoriesToShow?.categories}
        data={data.growingTips}
        showFeatured={false}
        slidesToShow={5}
      />
      {/* <LatestNews data={data.news} showFeatured={false} slidesToShow={5} /> */}
    </Layout>
  );
}

export async function getStaticProps({ defaultLocale, locale }) {
  // get parrent page translated URI
  const { data: translation } = await client.query({
    query: GET_PARRENT_TRANSLATION_URI,
    variables: {
      uri: `/${slugs.products.parrent}/${slugs.products.children.naNatural.slug}/`,
      contentLanguage: locale.toUpperCase(),
    },
  });

  // depending of selected locale choice translated or main url (from slug.js)
  const postUri =
    defaultLocale !== locale
      ? translation?.parentPageTranslationURI?.translation?.uri
      : slugs.products.parrent + "/" + slugs.products.children.naNatural.slug;

  // get page data using main or translated URI
  const { data: data } = await client.query({
    query: GET_PRODUCT_NATURAL_PEAT,
    skip: !postUri,
    variables: {
      uri: postUri,
      contentLanguage: locale.toUpperCase(),
      filterByLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 10,
  };
  return defaultProps;
}
