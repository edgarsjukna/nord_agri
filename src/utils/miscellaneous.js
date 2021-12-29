import { useRouter } from "next/router";
import { isEmpty } from "lodash";

// get translations from list ***

export default function translate(text) {
  const { locale } = useRouter();

  if (text === undefined || text[locale] === undefined) {
    return <span className="bg-red-400 text-white">Translation not found</span>;
  }
  return text[locale];
}

// Get translation from QUERY data ***

export const getTranslationIfExist = (content) => {
  const { locale, defaultLocale } = useRouter();

  // chack if content has translation & if is not default language
  if (!isEmpty(content)) {
    return content?.translation && defaultLocale !== locale
      ? content?.translation
      : content;
  } else {
    return {};
  }
};

// Limit text length ***

export const shrinkTextLength = (inText, maxLength, remTags) => {
  let text = inText;

  // Remove HTML tags
  if (remTags === undefined || remTags === true || remTags !== false) {
    text = text.replace(/<[^>]*>/g, "").replace(/\&nbsp;/g, " ");
  }

  if (inText.length > maxLength && maxLength !== 0) {
    // Cut text
    text = text.substring(0, maxLength);
    // Remove fragment after space
    text = text.substring(0, text.lastIndexOf(" ") + 1) + "…";
    return text;
  }
  return text;
};

// Shuffle array ***

export const shuffleArray = (array) => {
  let currentIndex = array.length,
    randomIndex;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

// Get image by size name from WP ***

export const getImageBySize = (image, size) => {
  let src = "";

  if (size === "full") {
    // Set original image size
    src = image?.featuredImage?.sourceUrl;
  } else {
    image?.featuredImage?.mediaDetails?.sizes.map((img) => {
      // Find by name and set image by size name
      if (img?.name === size) {
        src = img?.sourceUrl;
        return;
      }
    });
  }
  if (!src) {
    // If not size faound set main image size
    src = image?.featuredImage?.sourceUrl;
    console.warn(
      `Not found image size "${size}" for image:\n"${image?.featuredImage?.sourceUrl}"\nPassed original size.`
    );
  }
  return src;
};

/**
 * Get Singular or plural text.
 *
 * @param {Int} count Count.
 * @param {String} text text.
 *
 * @returns {string} Singular or plural from of text.
 */
export const getSingularOrPluralText = (count, text) => {
  return 1 < count ? `${text}s` : text;
};
