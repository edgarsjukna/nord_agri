import { useEffect, useState } from "react";
import { isEmpty } from "lodash";
import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";
import Arrow from "./Arrow";
import ImageCard from "../Images/ImageCard";
import Title from "../Title";
import Date from "../Date";
import { getImageBySize, shuffleArray } from "../../utils/miscellaneous";
import cx from "classnames";
import FullWithFrame from "../../layout/views/full-width-frame";

/** TODO: Make one component from this with haveFeatured? and count: 3 or 5
 */

export default function Slides({
  data,
  parentSlug,
  showFeatured,
  slidesToShow,
  categoriesToShow,
  autoplay,
  removeItemBySlug,
  paragraph,
  random,
}) {
  if (isEmpty(data)) {
    return null;
  }

  useEffect(() => {
    filterPosts(data?.edges, random, categoriesToShow);
  }, []);

  // const [loaded, setLoaded] = useState(false);
  const [filteredPosts, setFilteredPosts] = useState([]);
  // image loading
  const [featuredImageLoaded, setFeaturedImageLoaded] = useState(false);
  const handleFeaturedImageLoaded = () => setFeaturedImageLoaded(true);

  // ***** Post Filter
  const filterPosts = (postList, random, categoriesToShow) => {
    let posts = postList;

    // *** Randomise posts
    if (random) {
      posts = shuffleArray(posts);
    }

    // *** Check if filtering is necessary. If not - return
    if (isEmpty(categoriesToShow)) {
      setFilteredPosts(posts);
      return;
    }

    let filteredPostSlugs = [];
    let filteredPosts = [];

    // *** Get filter list slugs
    categoriesToShow.map((cat) => filteredPostSlugs.push(cat?.slug));

    // *** Add filtered post in array
    posts.map((post) => {
      filteredPostSlugs.map((categoryName) => {
        post?.node?.categories?.nodes?.find(({ slug }) => {
          if (slug.toLowerCase() === categoryName) {
            filteredPosts.push(post);
          }
        });
      });
    });
    // Set posts with categories
    setFilteredPosts(filteredPosts);
  };

  const slidesToShow3 = slidesToShow < 5 ? true : false;

  const settings = {
    dots: true,
    autoplay: autoplay ? true : false,
    speed: 300,
    autoplaySpeed: 4000,
    slidesToShow: slidesToShow,
    infinite: filteredPosts.length > slidesToShow,
    slidesToScroll: 1,
    arrows: true,
    draggable: true,
    swipe: true,
    nextArrow: <Arrow type="next" />,
    prevArrow: <Arrow type="prev" />,
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 4,
          infinite: filteredPosts.length > 4,
          dots: true,
        },
      },
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 3,
          infinite: filteredPosts.length > 3,
        },
      },
      {
        breakpoint: 850,
        settings: {
          slidesToShow: 2,
          infinite: filteredPosts.length > 2,
        },
      },
      {
        breakpoint: 620,
        settings: {
          slidesToShow: 1,
          infinite: filteredPosts.length > 1,
        },
      },
    ],
  };
  return (
    <>
      {/* ***** BIG FEATURED IMAGE */}

      {filteredPosts.map(({ node }, index) =>
        showFeatured && index === 0 ? (
          <Link key={node?.id} href={node?.uri}>
            <a className="hidden sm:block">
              <div className={"bg-na-gray-light-2 relative mt-4 mb-6"}>
                <div
                  className={cx(
                    !featuredImageLoaded ? "opacity-0" : "opacity-100",
                    ""
                  )}
                >
                  <div className="max-w-screen-lg absolute z-20 w-full text-center bottom-1 left-1/2 transform -translate-x-1/2 mb-3 lg:mb-10">
                    <div className="mb-4">
                      <Title title={node?.title} size={"lg"} />
                      {paragraph ? (
                        <p className="text-white text-lg mt-4">
                          {node?.acfGrowingTipsParagraph?.paragraph}
                        </p>
                      ) : (
                        <Date date={node?.date} />
                      )}
                    </div>
                  </div>
                  {/* Gradiant shading */}
                  <span className="absolute bottom-0 z-10 w-full h-1/2 opacity-50 bg-gradient-to-t from-black to-transparent"></span>
                  {/* Solid shading */}
                  {/* <span className="rounded-md absolute z-10 w-full h-full bg-black opacity-20"></span> */}
                  <Image
                    onLoad={handleFeaturedImageLoaded}
                    // src={node?.acfFeaturedImage?.featuredImage?.sourceUrl}
                    src={getImageBySize(node?.acfFeaturedImage, "1536x1536")}
                    alt={node?.title}
                    objectFit="cover"
                    layout="responsive"
                    width={1920}
                    height={650}
                    priority
                  />
                </div>
                <div className="block sm:hidden">
                  <Image
                    onLoad={handleFeaturedImageLoaded}
                    src={node?.acfFeaturedImage?.featuredImage?.sourceUrl}
                    alt={node?.title}
                    objectFit="cover"
                    layout="responsive"
                    width={650}
                    height={650}
                    priority
                  />
                </div>
              </div>
            </a>
          </Link>
        ) : null
      )}

      {/* ***** SLIDES */}

      <FullWithFrame topClasses={"mt-0"} botClasses={"mb-0"}>
        <div
          className={cx(
            "mb-10 mx-auto",
            slidesToShow3 ? "slick-3x-thumbnails" : "slick-5x-thumbnails"
          )}
        >
          <Slider {...settings}>
            {filteredPosts.map(({ node }, index) =>
              showFeatured && !index
                ? null
                : removeItemBySlug !== node?.slug &&
                  index <= 30 && (
                    <ImageCard
                      classes={"p-0 py-3 sm:p-3 xl:p-5"}
                      key={node.id}
                      title={node?.title}
                      titleTextSize={"sm"}
                      titleLength={60}
                      date={node?.date}
                      paragraph={node?.acfGrowingTipsParagraph?.paragraph}
                      image={node?.acfFeaturedImage}
                      // size={"thumbnail"}
                      parentSlug={parentSlug}
                      uri={node?.uri}
                      fixInSlider={true}
                    />
                  )
            )}
          </Slider>

          <style jsx>
            {`
              .slick-5x-thumbnails {
                max-width: 1920px;
              }
              .slick-3x-thumbnails {
                max-width: 1200px;
                width: 70%;
              }
              @media only screen and (max-width: 1500px) {
                .slick-3x-thumbnails {
                  max-width: 1920px;
                  width: 100%;
                }
              }
            `}
          </style>
        </div>
      </FullWithFrame>
    </>
  );
}
