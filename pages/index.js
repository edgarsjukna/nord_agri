import Layout from '../src/layout';
import ProductCategory from '../src/components/Images/ProductCategory';
import CategoryTextBlock from '../src/components/Images/CategoryTextBlock';
// import ImageCard from "../src/components/Images/ImageCard";
import Video from '../src/components/Home/Video';
import Social from '../src/components/Social';
import client from '../src/utils/apollo-client';
import translate from '../src/utils/miscellaneous';
import { dictionary } from '../src/translations';
import { GET_HOME } from '../src/queries';
import GrowingTips from '../src/components/GrowingTips';
import LatestNews from '../src/components/LatestNews';
// import cx from "classnames";
import FullWithFrame from '../src/layout/views/full-width-frame';

export default function Home({ data }) {
  // const twoPages = [data?.pageHortiflor, data?.pageSustainability];

  return (
    <Layout data={data}>
      <section className="select-none relative">
        <div className="text-center text-white w-full absolute z-10 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/3 pb-6">
          <h2 className="font-normal text-3xl lg:text-5xl">
            {translate(dictionary.homeHeaderFirstLine)}
          </h2>
          <p className="font-semibold text-8xl lg:text-9xl pt-4 px-6 uppercase">
            {translate(dictionary.homeHeaderSecondLine)}
          </p>
        </div>
        <Video />
      </section>

      <FullWithFrame
        maxWidth={'max-w-screen-xl'}
        topClasses={'mt-0'}
        botClasses={'mb-16'}
      >
        {/* <section className="px-8 lg:px-12"> */}
        <h1 className="text-center text-4xl font-semibold pt-8 lg:pt-6 pb-12">
          {translate(dictionary.naProducts)}
        </h1>
        {/* <section className="flex flex-col lg:flex-row justify-center px-9 md:px-7 lg:px-8 pt-4 lg:pt-3"> */}
        <section className="grid lg:grid-cols-2 gap-10 sm:gap-14">
          <ProductCategory data={data?.pageSubstrates} />
          <ProductCategory data={data?.pageHobbyPeat} />
          <ProductCategory data={data?.pageNaturalPeat} />
          <CategoryTextBlock
            heading={data?.page?.acf?.heading}
            text={data?.page?.acf?.text}
            imageUrl={'/chemical-bg.svg'}
          />
        </section>
      </FullWithFrame>

      <Social />

      <FullWithFrame
        maxWidth={'max-w-screen-xl'}
        topClasses={'mt-4'}
        botClasses={'mb-0'}
      >
        <section className="flex flex-col lg:flex-row justify-center gap-10 sm:gap-16 py-10 sm:pt-14 sm:pb-12">
          <ProductCategory data={data?.pageHortiflor} paragraph />
          <ProductCategory
            data={data?.pageSustainability}
            customSlug={'about-us#sustainability'}
            paragraph
          />
        </section>
      </FullWithFrame>

      <GrowingTips
        data={data.growingTips}
        showFeatured={true}
        slidesToShow={3}
        classnames={'pt-0 pb-1'}
      />
      <div className="bg-white">
        <LatestNews
          data={data.news}
          showFeatured={false}
          slidesToShow={4}
          classnames={'pt-4 pb-4'}
        />
      </div>
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_HOME,
    variables: {
      uri: '/',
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
