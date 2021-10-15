import React, { Component } from "react";
import GoogleMapReact, { Marker } from "google-map-react";
import Image from "next/image";
// import Pin from "../../components/Icons/pin";

const LoacationPin = ({ text, className }) => (
  <div>
    <div className="relative transform -translate-y-1/2 -translate-x-1/2">
      <div className="text-4xl text-center absolute flex flex-col items-center bottom-0 transform -translate-x-1/2">
        <span className="bg-white px-4 py-3 mb-3 rounded-md text-xs whitespace-nowrap shadow-lg">
          Elizabetes street 2A – 2,<br/> LV-1010, Riga, Latvia
        </span>
        <img className={className} src="/pin.svg" width={33} height={33}  alt="" />
      </div>
    </div>
  </div>
);

export default function SimpleMap() {
  const defaultProps = {
    center: {
      lat: 56.95814,
      lng: 24.1081
    },
    zoom: 14
  };

  return (
    <div 
      // style={{ height: "100%", width: "100%" }}
      className="flex w-full h-full"
    >
      <GoogleMapReact
        bootstrapURLKeys={{ key: "AIzaSyDyoSX6nx4l3vPAYHquNl3uUrDdzai4Bb8" }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
      >
        <LoacationPin
          lat={defaultProps.center.lat}
          lng={defaultProps.center.lng}
        />
      </GoogleMapReact>
    </div>
  );
}

// import {
//   GoogleMap,
//   useJsApiLoader,
//   Marker
// } from "@react-google-maps/api";

// const containerStyle = {
//   width: "400px",
//   height: "400px"
// };

// const center = {
//   lat: 56.95814303080736,
//   lng: 24.10808666965418
// };

// export default function LoacationMap() {
//   const { isLoaded } = useJsApiLoader({
//     id: "google-map-script",
//     googleMapsApiKey: "AIzaSyDyoSX6nx4l3vPAYHquNl3uUrDdzai4Bb8"
//   });

//   return isLoaded ? (
//     <GoogleMap
//       mapContainerStyle={containerStyle}
//       center={center}
//       zoom={16}
//     >
//     <Marker
//       position={center}
//     />
//     </GoogleMap>
//   ) : (
//     <></>
//   );
// }
