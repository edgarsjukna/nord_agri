import { gql } from "@apollo/client";
import {
  page,
  growingTips,
  news,
  menus,
  languages,
  seoFragment,
  childrenProducts,
  tags,
  categories,
  categoriesToShowInSlider,
  acfThumbnails,
} from "./fragments";
import { slugs } from "../../src/utils/slugs";

// HOME ***

export const GET_SEARCH_RESULTS_WITH_TOTALS = gql`
  query GET_SEARCH_RESULTS_WITH_TOTALS($first: Int, $after: String, $query: String) {
    pages: pages(first: $first, after: $after, where: { search: $query }) {
      edges {
        node {
          id
          title
          slug
          content
          uri
          acfIsProduct {
            isProduct
          }
          ${acfThumbnails}
        }
        cursor
      }
      pageInfo {
        offsetPagination {
          total
        }
        hasNextPage
        endCursor
      }
    }
    growingTips: growingTips(first: $first, after: $after, where: { search: $query }) {
      edges {
        node {
          id
          title
          slug
          content
          uri
          ${acfThumbnails}
        }
        cursor
      }
      pageInfo {
        offsetPagination {
          total
        }
        hasNextPage
        endCursor
      }
    }
    news: news(first: $first, after: $after, where: { search: $query }) {
      edges {
        node {
          id
          title
          slug
          content
          uri
          ${acfThumbnails}
        }
        cursor
      }
      pageInfo {
        offsetPagination {
          total
        }
        hasNextPage
        endCursor
      }
    }
  }
`;

// export const GET_SEARCH_RESULTS = gql`
//   query GET_SEARCH_RESULTS($first: Int, $after: String, $query: String) {
//     growingTips: growingTips(first: $first, after: $after, where: { search: $query }) {
//       edges {
//         node {
//           id
//           title
//           slug
//           content
//           acfFeaturedImage {
//             featuredImage {
//               sourceUrl
//               id
//             }
//           }
//         }
//         cursor
//       }
//       pageInfo {
//         hasNextPage
//         endCursor
//       }
//     }
//   }
// `;

export const GET_SEARCH_PAGE = gql`
  query GET_SEARCH_PAGE ($uri: ID!, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    page: page(id: $uri, idType: URI) {
      title
      content
      uri
      ${categoriesToShowInSlider}
      acfNaturalPeat {
        rppHeaderBody
        rppHeader
        specifications
        naturalWhitePeat
        rppImage {
          sourceUrl
        }
      }
      ${acfThumbnails}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        content
        uri
        acfNaturalPeat {
          rppHeaderBody
          rppHeader
          specifications
          naturalWhitePeat
          rppImage {
            sourceUrl
          }
        }
        ${acfThumbnails}
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

export const GET_HOME = gql`
  query GET_HOME ($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    pageHortiflor: page(id: "337", idType: DATABASE_ID) {
      title
      id
      uri
      content
      acfParagraph {
        paragraph
      }
      ${acfThumbnails}
    }
    pageSustainability: page(id: "970", idType: DATABASE_ID) {
      title
      id
      uri
      content
      acfParagraph {
        paragraph
      }
      ${acfThumbnails}
    }
    pageSubstrates: page(id: "${slugs.products.parrent}/${slugs.products.children.naSubstrates.slug}", idType: URI) {
      title
      uri
      translation(language: $contentLanguage) {
        title
        uri
      }
      ${acfThumbnails}
    }
    pageHobbyPeat: page(id: "${slugs.products.parrent}/${slugs.products.children.naHobby.slug}", idType: URI) {
      title
      uri
      translation(language: $contentLanguage) {
        title
        uri
      }
      ${acfThumbnails}
    }
    pageNaturalPeat: page(id: "${slugs.products.parrent}/${slugs.products.children.naNatural.slug}", idType: URI) {
      title
      uri
      translation(language: $contentLanguage) {
        title
        uri
      }
      ${acfThumbnails}
    }
    page: page(id: $uri, idType: URI) {
      title
      slug
      date
      uri
      content
      acf {
        heading
        text
      }
      ${categoriesToShowInSlider}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        slug
        date
        uri
        content
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

export const GET_PRODCTS = gql`
  query GET_PRODCTS($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    ${childrenProducts}
    page: page(id: $uri, idType: URI) {
      title
      content
      uri
      ${categoriesToShowInSlider}
      acfAddHeading {
        heading1
        heading2
        heading3
        heading4
        heading5
        position1
        position2
        position3
        position4
        position5
        text1
        text2
      }
      acfNaturalPeat {
        rppHeaderBody
        rppHeader
        specifications
        naturalWhitePeat
        rppImage {
          sourceUrl
        }
      }
      ${acfThumbnails}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        content
        uri
        acfNaturalPeat {
          rppHeaderBody
          rppHeader
          specifications
          naturalWhitePeat
          rppImage {
            sourceUrl
          }
        }
        ${acfThumbnails}
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

export const GET_PRODUCTS_CATEGORIES = gql`
  query GET_PRODUCTS_CATEGORIES ($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    pageChildrens: page(id: $uri, idType: URI) {
      title
      uri
      children {
        nodes {
          uri
          ... on Page {
            id
            title
            translation(language: EN) {
              title
            }
            ${acfThumbnails}
          }
        }
      }
    }
    page: page(id: $uri, idType: URI) {
      title
      slug
      date
      uri
      content
      acf {
        heading
        text
      }
      seo {
        ...seoFragment
      }
      ${categoriesToShowInSlider}
      ${acfThumbnails}
      translation(language: $contentLanguage) {
        title
        slug
        date
        uri
        content
        acf {
          heading
          text
        }
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

export const GET_PARRENT_TRANSLATION_URI = gql`
  query GET_PARRENT_TRANSLATION_URI(
    $uri: ID!
    $contentLanguage: LanguageCodeEnum!
  ) {
    parentPageTranslationURI: page(id: $uri, idType: URI) {
      translation(language: $contentLanguage) {
        uri
      }
    }
  }
`;

export const GET_PRODUCT_NATURAL_PEAT = gql`
  query GET_PRODUCT_NATURAL_PEAT ($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    ${childrenProducts}
    page: page(id: $uri, idType: URI) {
      title
      content
      uri
      ${categoriesToShowInSlider}
      acfNaturalPeat {
        rppHeaderBody
        rppHeader
        rppImage {
          sourceUrl
        }
        specifications
        naturalWhitePeat
        moisture {
          heading
          value
        }
        phLevel {
          heading
          value
        }
        ecLevel {
          heading
          value
        }
        bagSizes {
          heading
          value
        }
      }
      ${acfThumbnails}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        content
        uri
        acfNaturalPeat {
          rppHeaderBody
          rppHeader
          rppImage {
            sourceUrl
          }
          specifications
          naturalWhitePeat
          moisture {
            heading
            value
          }
          phLevel {
            heading
            value
          }
          ecLevel {
            heading
            value
          }
          bagSizes {
            heading
            value
          }
        }
        ${acfThumbnails}
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

// ORGANICS ***

export const GET_ORGANICS_PAGE = gql`
  query GET_ORGANICS_PAGE ($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${growingTips}
    page: page(id: $uri, idType: URI) {
      title
      content
      uri
      acfOrganics {
        description
        descriptionHeading
        efficiency
        efficiencyHeading
        wateringHeading
        watering
        spryingHeading
        usageHeading
        sparying
        soakingHeading
        soaking
        reviewsHeading
        reviews
        preparingHeading
        preparing
        fieldGroupName
        specification
      }
      ${acfThumbnails}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        content
        uri
        acfOrganics {
          description
          descriptionHeading
          efficiency
          efficiencyHeading
          wateringHeading
          watering
          spryingHeading
          usageHeading
          sparying
          soakingHeading
          soaking
          reviewsHeading
          reviews
          preparingHeading
          preparing
          fieldGroupName
          specification
        }
        ${acfThumbnails}
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

// GROWING TIPS ***

export const GET_GROWING_TIPS = gql`
  query GET_GROWING_TIPS ($uri: String, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum, $filterByLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${page}
    ${news}
    ${growingTips}
    ${tags}
    ${categories}
  }
  ${seoFragment}
`;

export const GET_GROWING_TIPS_FILTER = gql`
  query GET_GROWING_TIPS_FILTER(
    $categories: String
    $filterByLanguage: LanguageCodeFilterEnum
  ) {
    growingTips: growingTips(first: 20, where: { categoryName: $categories, status: PUBLISH, language: $filterByLanguage }) {
      edges {
        node {
          id
          date
          title
          slug
          uri
          content
        acfGrowingTipsParagraph {
          paragraph
        }
          ${acfThumbnails}
          categories {
            nodes {
              name
              id
              slug
            }
          }
          tags {
            nodes {
              id
              slug
              name
            }
          }
        }
      }
    }
  }
`;

export const GET_GROWING_TIP_ARTICLE = gql`
  query GET_GROWING_TIP_ARTICLE($id: ID!, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum, $filterByLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    post: growingTip(id: $id, idType: SLUG) {
      title
      id
      slug
      date
      uri
      content
      seo {
        ...seoFragment
      }
      acfGrowingTipsParagraph {
        paragraph
      }
      translation(language: $contentLanguage) {
        title
        slug
        date
        uri
        content
        seo {
          ...seoFragment
        }
      }
      ${acfThumbnails}
    }
  }
  ${seoFragment}
`;

// NEWS ***

export const GET_NEWS = gql`
  query GET_NEWS ($uri: String, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum, $filterByLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${page}
    ${news}
    ${growingTips}
  }
  ${seoFragment}
`;

export const GET_NEWS_ARTICLE = gql`
  query GET_NEWS_ARTICLE($id: ID!, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum, $filterByLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    post: new(id: $id, idType: SLUG) {
      title
      slug
      date
      uri
      content
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        slug
        date
        uri
        content
        seo {
          ...seoFragment
        }
      }
      ${acfThumbnails}
    }
  }
  ${seoFragment}
`;

export const GET_NEWS_SLUGS = gql`
  query GET_NEWS_SLUGS {
    news(first: 150) {
      nodes {
        slug
      }
    }
  }
`;

export const GET_GROWING_TIPS_SLUGS = gql`
  query GET_GROWING_TIPS_SLUGS {
    growingTips(first: 150) {
      nodes {
        slug
      }
    }
  }
`;
// Page ***
export const GET_PAGE = gql`
  query GET_PAGE ($uri: ID!, $filterByLanguage: LanguageCodeFilterEnum, $contentLanguage: LanguageCodeEnum!, $menuLanguage: LanguageCodeFilterEnum) {
    ${languages}
    ${menus}
    ${news}
    ${growingTips}
    page: page(id: $uri, idType: URI) {
      title
      slug
      date
      uri
      content
      ${categoriesToShowInSlider}
      ${acfThumbnails}
      seo {
        ...seoFragment
      }
      translation(language: $contentLanguage) {
        title
        slug
        date
        uri
        content
        ${acfThumbnails}
        seo {
          ...seoFragment
        }
      }
    }
  }
  ${seoFragment}
`;

export const GET_PAGES_URI = gql`
  query GET_PAGES_URI {
    pages: pages(last: 1) {
      nodes {
        id
        uri
      }
    }
  }
`;
