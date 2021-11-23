import Layout from "../../../src/layout";
import Social from "../../../src/components/Social";
import client from "../../../src/utils/apollo-client";
import { getTranslationIfExist } from "../../../src/utils/miscellaneous";
import { GET_ORGANICS_PAGE } from "../../../src/queries";
import GrowingTips from "../../../src/components/GrowingTips";
import { slugs } from "../../../src/utils/slugs";
import HeaderImage from "../../../src/components/Images/HeaderImage";
import { isEmpty } from "lodash";
import { sanitize } from "../../../src/utils/sanitize";
import Image from "next/image";
import H3Green from "../../../src/components/Headings/H3Green";
import FullWithFrame from "../../../src/layout/views/full-width-frame";
import cx from "classnames";
// import { useEffect, useState } from "react";
// import translate from "../../../src/utils/miscellaneous";
// import { dictionary } from "../../../src/translations";
// import { shrinkTextLength } from "../../../src/utils/miscellaneous";
// import { contextType } from "google-map-react";

export default function NaturalPeat({ data }) {
  if (isEmpty(data)) {
    return <div>No data recaived</div>;
  }

  const __page = getTranslationIfExist(data?.page);

  return (
    <Layout data={data}>
      <HeaderImage
        title={__page?.title}
        image={data?.page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-lg"}>
        <article className={"text-sm  mx-auto leading-relaxed mb-6"}>
          <section className={"w-full flex flex-col md:flex-row mt-4 mb-10"}>
            <div className={"w-full md:w-1/2"}>
              <Image
                src={"/sachet.jpg"}
                alt={"Humic+"}
                width={800}
                height={458}
              />
            </div>
            <div className={"w-full md:w-1/2 pl-4"}>
              <h2 className={"text-xl font-bold uppercase mb-4"}>
                {__page?.acfOrganics?.descriptionHeading}
              </h2>
              <div
                className="innerHtml organics humic-description leading-normal"
                dangerouslySetInnerHTML={{
                  __html: sanitize(__page?.acfOrganics?.description),
                }}
              />
            </div>
          </section>

          <section
            className={
              "w-full flex flex-col p-6 mb-10 rounded-lg text-na-green-dark-darker-1 bg-na-green-light-lighter border border-na-green-light-darker-1 border-opacity-50"
            }
          >
            <h2 className="text-xl font-bold uppercase mb-3 pb-5 border-b border-na-green-light-darker-1 border-opacity-50">
              {__page?.acfOrganics?.efficiencyHeading}
            </h2>
            <div
              className="innerHtml organics efficiency"
              dangerouslySetInnerHTML={{
                __html: sanitize(__page?.acfOrganics?.efficiency),
              }}
            />
          </section>

          <section className="mb-10">
            <H3Green classNames="">
              {__page?.acfOrganics?.specification}
            </H3Green>
            <div className="flex m-auto flex-col sm:flex-row justify-between w-max sm:w-full pl-8 sm:pl-0">
              <Specification
                title={"Humic Acid"}
                value={"123 g/liter"}
                src="/icons/ico-acid.svg"
              />
              <Specification
                title={"Electric Conductivity"}
                value={"1:5, 20°C 2.64mS/c"}
                src="/icons/ico-ec.svg"
              />
              <Specification
                title={"Ph Level"}
                value={"10.0"}
                src="/icons/ico-ph.svg"
              />
              <Specification
                title={"Calcium"}
                value={"mg/kg 16300 ± 800"}
                src="/icons/ico-ca.svg"
              />
              <Specification
                title={"Humidity"}
                value={"78,2%"}
                src="/icons/ico-hum.svg"
              />
            </div>
          </section>

          {/* PREPEARING */}

          <section className="flex flex-col md:flex-row mb-4">
            <div className="w-full md:w-1/3 pb-12 md:pb-28">
              <H3Green classNames="pb-10 md:pb-6">
                {__page?.acfOrganics?.preparingHeading}
              </H3Green>
              <div className="flex m-auto items-center max-w-xs md:w-full pt-5 md:pt-8 md:pb-7 rounded-lg h-full bg-gradient-to-r from-gray-50 to-gray-200">
                <div>
                  <Image
                    src="/organics_prepearing.svg"
                    alt={"Prepearing Humic+"}
                    width="1000"
                    height="1000"
                  />
                  <div
                    className="innerHtml mx-6 pt-5 text-center font-semibold leading-normal border-t border-na-gray-dark border-opacity-10"
                    dangerouslySetInnerHTML={{
                      __html: sanitize(__page?.acfOrganics?.preparing),
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3 md:pl-12">
              <H3Green classNames="pb-10 md:pb-6">
                {__page?.acfOrganics?.usageHeading}
              </H3Green>

              <Usage
                heading={__page?.acfOrganics?.soakingHeading}
                content={__page?.acfOrganics?.soaking}
                image={"/organics_soaking.svg"}
                border={true}
              />

              <Usage
                heading={__page?.acfOrganics?.wateringHeading}
                content={__page?.acfOrganics?.watering}
                image={"/organics_roots.svg"}
                border={true}
              />

              <Usage
                heading={__page?.acfOrganics?.spryingHeading}
                content={__page?.acfOrganics?.sparying}
                image={"/organics_spray.svg"}
              />
            </div>
          </section>

          <section
            className={
              "w-full flex flex-col p-6 mb-10 rounded-lg text-na-green-dark-darker-1 bg-na-green-light-lighter border border-na-green-light-darker-1 border-opacity-50"
            }
          >
            <h2 className="text-xl text-center md:text-left font-bold uppercase mb-3 pb-5 border-b border-na-green-light-darker-1 border-opacity-50">
              {__page?.acfOrganics?.reviewsHeading}
            </h2>
            <div
              className="innerHtml organics review bg-na-green-light-lighter"
              dangerouslySetInnerHTML={{
                __html: sanitize(__page?.acfOrganics?.reviews),
              }}
            />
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

export async function getStaticProps({ locale }) {
  // get page data using main or translated URI
  const { data: data } = await client.query({
    query: GET_ORGANICS_PAGE,
    variables: {
      uri: `/${slugs.products.parrent}/${slugs.products.children.naHobby.slug}/organics/`,
      contentLanguage: locale.toUpperCase(),
      filterByLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 60,
  };
  return defaultProps;
}

const Specification = ({ src, title, value }) => {
  return (
    <div className="flex items-center text-xs leading-relaxed sm:flex-col sm:text-center lg:flex-row lg:text-left mt-5 md:my-6">
      <Image src={src} alt={title} width="62" height="62" />
      <div className="ml-2 sm:ml-0 lg:ml-2">
        <h3 className="font-bold text-sm uppercase">{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
};

const Usage = ({ heading, content, image, border }) => {
  return (
    <div
      className={cx(
        "flex flex-col md:flex-row md:items-start pb-10 md:pb-6",
        border && "md:border-b border-gray-300 border-dashed md:mb-7"
      )}
    >
      <div className="flex flex-col w-full md:w-3/12">
        <Image src={image} alt={heading} width="300" height="300" />
      </div>
      <div className="w-full md:w-3/4 md:ml-4 mt-6 md:mt-0 text-center md:text-left">
        <h2 className="text-lg font-bold uppercase mb-4 md:mb-1">{heading}</h2>
        <div
          className="innerHtml organics usage leading-normal"
          dangerouslySetInnerHTML={{
            __html: sanitize(content),
          }}
        />
      </div>
    </div>
  );
};
