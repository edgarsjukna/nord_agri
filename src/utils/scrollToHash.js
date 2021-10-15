import { Link, Button, Element, Events, animateScroll as scroll, scrollSpy, scroller } from 'react-scroll'
export default function scrollToHash(offset, duration, delay) {

  let hash = document.location.hash;

  if (hash) {
    // Remove "#" and leave hash name
    let hashName = hash.replace("#", "");
    // Stroll to
    scroller.scrollTo(hashName, {
      offset: offset ? offset : -100,
      duration: duration ? duration : 1000,
      delay: delay ? delay : 0,
      smooth: "easeInOutQuint"
    });
  }
  
  return;
}
