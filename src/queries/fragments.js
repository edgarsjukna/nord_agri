export const seo = `
seo {
  breadcrumbs {
    text
    url
  }
  title
  metaDesc
  metaRobotsNoindex
  metaRobotsNofollow
  opengraphAuthor
  opengraphDescription
  opengraphTitle
  schemaDetails
  opengraphImage {
    sourceUrl
  }
  opengraphSiteName
  opengraphPublishedTime
  opengraphModifiedTime
  twitterTitle
  twitterDescription
  twitterImage {
    sourceUrl
  }
}
`;

export const acfThumbnails = `
  acfFeaturedImage {
    featuredImage {
      sourceUrl
      id
      mediaDetails {
        sizes {
          sourceUrl
          name
        }
      }
    }
  }
`;

export const categoriesToShowInSlider = `
  acfCategoriesToShow {
    categories {
      name
      slug
    }
  }
`;

export const menu = `
  id
  label
  url
  path
`;

export const pageAndPost = `
  title
  slug
  date
  uri
  content
  ${acfThumbnails}
  ${seo}
`;

export const menus = `
  headerMenu: menuItems(where: {language: $menuLanguage, location: HEADER, parentId: "0"}) {
    edges {
      node {
        ${menu}
        childItems {
          edges {
            node {
              ${menu}
              childItems {
                edges {
                  node {
                    ${menu}
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  footerMenu: menuItems(where: {language: $menuLanguage, location: FOOTER, parentId: "0"}) {
    edges {
      node {
        ${menu}
        childItems {
          edges {
            node {
              ${menu}
            }
          }
        }
      }
    }
  }
`;

export const languages = `
  languages: languages {
    code
    id
    name
    slug
  }
`;

// export const postACF = `
//   acf {
//     featured {
//       mediaItemUrl
//     }
//     thumbnail {
//       mediaItemUrl
//     }
//   }
// `;

export const page = `
  page: pageBy(uri: $uri) {
    ${pageAndPost}
    translation(language: $contentLanguage) {
      ${pageAndPost}
      }
    seo {
      ...seoFragment
    }
  }
`;

export const post = `
  post: postBy(slug: $slug) {
    ${pageAndPost}
    translation(language: $contentLanguage) {
      ${pageAndPost}
    }
    seo {
      ...seoFragment
    }
    ${acfThumbnails}
  }
`;

export const posts = `
  posts: posts( first: 20 where: {language: $filterByLanguage, orderby: { field: DATE, order: DESC }, status: PUBLISH }) {
    edges {
      node {
        id
        date
        title
        slug
        content
        ${acfThumbnails}
      }
    }
  }
`;
export const seoFragment = `
  fragment seoFragment on PostTypeSEO {
    breadcrumbs {
      text
      url
    }
    title
    metaDesc
    metaRobotsNoindex
    metaRobotsNofollow
    opengraphAuthor
    opengraphDescription
    opengraphTitle
    schemaDetails
    opengraphImage {
      sourceUrl
    }
    opengraphSiteName
    opengraphPublishedTime
    opengraphModifiedTime
    twitterTitle
    twitterDescription
    twitterImage {
      sourceUrl
    }
  }
`;

export const childrenProducts = `
  products: page(id: $uri, idType: URI) {
    title
    uri
    acfProducts {
      peatFractionSize
    }
    children(first: 99) {
      nodes {
        ... on Page {
          id
          slug
          title
          content
          ${acfThumbnails}
          acfProducts {
            peatFractionSize
          }
        }
      }
    }
  }
`;

export const growingTips = `
  growingTips: growingTips( first: 20, where: {status: PUBLISH, language: $filterByLanguage }) {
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
`;

export const news = `
  news: news( first: 20 where: {language: $filterByLanguage, status: PUBLISH }) {
    edges {
      node {
        id
        date
        title
        slug
        uri
        content
        ${acfThumbnails}
      }
    }
  }
`;

export const tags = `
  tags: tags {
    nodes {
      slug
      id
      name
    }
  }
`;

export const categories = `
  categories {
    nodes {
      name
      slug
      id
      count
    }
  }
`;
