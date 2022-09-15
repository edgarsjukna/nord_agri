import Head from 'next/head';
import Menu from '../components/Header/Menu';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import { isEmpty } from 'lodash';
import { sanitize } from '../utils/sanitize';
import { useRouter } from 'next/router';
import { getTranslationIfExist } from '../utils/miscellaneous';
import PropTypes from 'prop-types';
import CookiesInfo from '../components/cookies';

export default function Layout({ data, children }) {
  // const { asPath } = useRouter();
  const { page, post, languages, headerMenu, footerMenu, slug } = data || {};
  const content = page ? page : post;
  const __content = getTranslationIfExist(content);

  if (isEmpty(content)) {
    console.error('No data received in main Layout');
    return null;
  }

  // console.log(`Data from layout in ${asPath}`, data);

  return (
    <>
      <Seo seo={__content?.seo} uri={__content?.uri} />
      <Head>
        <link rel="icon" href="/favicon.ico" />
        {content?.seo?.schemaDetails && (
          <script
            type="application/ld+json"
            className="yoast-schema-graph"
            key="yoastSchema"
            dangerouslySetInnerHTML={{
              __html: sanitize(__content.seo.schemaDetails),
            }}
          />
        )}
        {/* Global Site Tag (gtag.js) - Google Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
              page_path: window.location.pathname,
            });
          `,
          }}
        />
      </Head>
      {/* <div className={"fixed z-50 bottom-0 right-0 text-na-green-light bg-na-green-dark opacity-80 rounded m-1 px-2 py-1 text-xs"}>v0.5</div> */}
      <Menu
        className
        headerMenu={headerMenu}
        languages={languages}
        slug={slug}
      />
      <main className="bg-white">{children}</main>
      <CookiesInfo />
      <Footer footerMenu={footerMenu} />
    </>
  );
}

Layout.propTypes = {
  headerMenu: PropTypes.object,
  slug: PropTypes.string,
};

Layout.defaultProps = {
  headerMenu: {},
  slug: '',
};
