import React from "react";

export default function Arrow({ type, onClick }) {
  const className = type === "prev" ? "rotate-180 -left-10" : " -right-10";
  const alt = type === "prev" ? "Previous" : "Next";

  return (
    <span
      className={`hidden lg:block absolute cursor-pointer top-2/4 transform -translate-y-2/4 duration-500 ease-in-out hover:scale-125 ${className}`}
      onClick={onClick}
    >
      <img width="28" height="28" src="/arrow-right.svg" alt={alt} />
    </span>
  );
}
