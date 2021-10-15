import React from "react";
import Link from "next/link";

export default function SocialButton({ href, children, icon, target }) {

  let openTarget = target === "_blank" ? "_blank" : null;

  return (
    <Link href={href}>
      <a target={openTarget} className="flex items-center">
        <div className="w-10 h-10 md:w-9 md:h-9 fill-current text-white mx-0 md:mr-2 md:ml-9 lg:ml-16">{icon}</div>
        <div className="hidden md:block">{children}</div>
      </a>
    </Link>
  );
}
