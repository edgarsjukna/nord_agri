import { useState } from "react";
import ReactPlayer from "react-player/lazy";
import cx from "classnames";

export default function Video() {
  const [loaded, setLoaded] = useState(false);
  const handleLoad = () => setLoaded(true);

  return (
    <div
      className={`player_section__wrapper relative flex items-center w-full overflow-hidden bg-na-gray-dark`}
    >
      <div className="absolute z-10 bottom-0 bg-img-curve w-full fill-current text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 16.9"
          width="100%"
          height="auto"
        >
          <path d="M0,16.9C0,16.9,210.6,0,400.3,0S800,16.9,800,16.9v9.5H0V16.9z" />
        </svg>
      </div>
      <div
        className={cx(
          !loaded ? "opacity-0" : "opacity-80",
          "opacity-50 player__outer duration-75 transition-opacity right-2/4 transform translate-x-2/4 min-w-0 xl:w-full xl:relative"
        )}
      >
        <ReactPlayer
          onReady={handleLoad}
          url="/na-home-video.mp4"
          loop={true}
          muted={true}
          playing={true}
          width="100%"
          height="100%"
        />
      </div>

      <style jsx>
        {`
          .player__outer {
            position: absolute;
          }
          .player_section__wrapper {
            height: 530px;
          }
          @media only screen and (max-width: 1500px) {
            .player__outer {
              min-width: 1500px;
            }
          }
        `}
      </style>
    </div>
  );
}
