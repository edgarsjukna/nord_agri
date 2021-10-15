import { Link } from "react-scroll";
import { useState } from "react";

export default function StickyList({ products }) {
  const [onInactive, setOnInactive] = useState(true);

  return (
    <section className="hidden lg:block w-3/12">
      <ul className="sticky top-28 mb-12 list-none">
        {products &&
          products?.children?.nodes.map(({ id, slug, title }, index) => (
            <li
              key={id}
              style={{ fontSize: "0.8rem" }}
              className={
                "cursor-pointer text-gray-500 border-l pl-6 ml-12 capitalize"
              }
            >
              <Link
                // https://www.npmjs.com/package/react-scroll
                className={`${
                  onInactive && !index && "text-black font-semibold"
                } py-2 block`}
                activeClass={"transition duration-500 text-black font-semibold"}
                to={slug}
                spy={true} // make Link selected when scroll is at its targets position
                hashSpy={true} // update hash based on spy, containerId has to be set to scroll a specific element.
                onSetInactive={(e) => setOnInactive(!onInactive)} // invoke whenever link is lose the active status
                onSetActive={(e) => setOnInactive(!onInactive)} // invoke whenever link is being set to active
                offset={-50} // scroll additional px ( like padding )
                // smooth={true} // animate the scrolling
                // duration={500} // time of the scroll animation - can be a number or a function (function (scrollDistanceInPx) { return duration; }), that allows more granular control at run-time
                // delay={100} // wait x milliseconds before scroll
                // isDynamic={true} // in case the distance has to be recalculated - if you have content that expands etc.
                // ignoreCancelEvents={false} // ignores events which cancel animated scrolling
                // spyThrottle={500} // time of the spy throttle - can be a number
                // onSetActive={}
              >
                {title}
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
