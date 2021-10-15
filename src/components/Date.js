import React from "react";
import moment from "moment";

export default function Date({ date }) {
  
  if(date === undefined ) {
    return null;
  }

  return (
    <p className="text-white text-xs mt-4">
      {moment(date).format("MMMM Do YYYY")}
    </p>
  );
}
