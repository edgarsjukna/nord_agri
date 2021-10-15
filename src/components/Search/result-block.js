// import cx from 'classnames';
// import { getSingularOrPluralText } from '../../utils/miscellaneous';
import { useEffect, useState } from "react";
import Link from "next/link";
import SimpleImage from "../../components/Images/SimpleImage";
import { sanitize } from "../../utils/sanitize";
import { shrinkTextLength } from "../../utils/miscellaneous";
import { getImageBySize } from "../../utils/miscellaneous";
import { imageOptions } from "../../utils/page-options";

const ResultBlock = ({ key, title, categoryName, content, uri, images, isProduct }) => {

  const size = imageOptions.variousImage.size;
  const priority = imageOptions.variousImage.priority;
  const [category, setCategory] = useState("");
  const [resultUri, setResultUri] = useState("");
  // const resultUri = isProduct ? slashToHash(uri) : uri;
  
  useEffect(() => {
    setCategory(categoryName);
    setResultUri(isProduct ? slashToHash(uri) : uri);
  }, []);
  
  const slashToHash = (uri) => {

    String.prototype.replaceAt = function(index, replacement) {
      if (index >= this.length) {
          return this.valueOf();
      }
      var chars = this.split('');
      chars[index] = replacement;
      return chars.join('');
    }
    
    let remSlashText = uri.replace(/\/$/, '');
    let changeToHash = remSlashText.replaceAt(remSlashText.lastIndexOf("/"), "#");
    
    setCategory("Product");

    return changeToHash;
  }
  

  return (
    <div key={key} className="w-full md:w-1/4 px-0 md:px-6 pb-4 md:pb-6">
      <Link href={resultUri} >
        <a>
          <SimpleImage
            src={getImageBySize(images, size)}
            alt={title}
            priority={priority}
            width="600"
            height="400"
          />
          <h2 className="text-base leading-snug mt-4 mb-2">
            {title}
            {/* <span className="ml-1 text-xs font-normal text-gray-400">- {categoryName}</span> */}
          </h2>
          <p className="text-xs capitalize my-2 text-gray-400">{category}</p>
        </a>
      </Link>
      <p
        className="text-sm"
        dangerouslySetInnerHTML={{
          __html: shrinkTextLength(sanitize(content), 90),
        }}
      />
    </div>
  );
};

export default ResultBlock;
