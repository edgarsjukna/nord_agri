import cx from "classnames";
import { sanitize } from "../../utils/sanitize";

export default function SectionHeading({ headings, index }) {
  let heading = "";
  let text = "";

  const foundPosIndex = Object.keys(headings).find(
    (key) => headings[key] === index + 1
  );

  if (foundPosIndex) {
    heading = headings[`heading${parseInt(foundPosIndex.slice(-1))}`];
    text = headings[`text${parseInt(foundPosIndex.slice(-1))}`];
  }

  return heading === null || heading === undefined || heading.length < 1 ? (
    <div className="border-t" />
  ) : (
    <div className="pt-4 pb-6 mb-8">
      <h2 className={cx(text ? "pb-4" : "pb-0", "text-na-green-dark")}>
        {heading}
      </h2>
      <p
        className="text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: sanitize(text) }}
      />
    </div>
  );
}
