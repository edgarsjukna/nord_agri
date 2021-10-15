import React from "react";
import Link from "next/link";

export default function Button({ href, children }) {
  return (
    <div className="flex justify-center">
      <Link href={href}>
        <a className="rounded-full bg-na-green-dark text-white text-sm font-semibold px-8 py-3 uppercase m-6">
          {children}
        </a>
      </Link>
    </div>
  );
}
