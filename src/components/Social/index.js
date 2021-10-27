import React from "react";
import Linkedin from "../Icons/social/Linkedin";
import Facebook from "../Icons/social/Facebook";
import Youtube from "../Icons/social/Youtube";
import Email from "../Icons/social/Email";
import { dictionary } from "../../translations/index";
import translate from "../../utils/miscellaneous";
import SocialButton from "./SocialButton";
import SubscribeForm from "./SubscribeForm";
// import cx from 'classNames'
// import styles from "../../styles/Social.module.css";

export default function Social() {
  return (
    <section className={"w-full"}>
      <div className="bg-na-gray-dark bg-top bg-opacity-50 bg-img-green-vawes text-white w-full text-center px-10">
        <div className="pt-6 pb-8">
          <h2 className="text-5xl md:text-4xl leading-tight my-6">
            Join our newsletter
          </h2>
          <p className="text-sm mt-3">
            Subscribe to our newsletter to receive news, updates and product
            announcements!
          </p>
        </div>
        <div className="mb-10">
          <SubscribeForm />
        </div>

        <div className="border-t border-white border-opacity-20 font-semibold flex flex-wrap justify-evenly md:justify-center items-center py-7">
          <span className="text-center w-full lg:w-auto hidden lg:block">
            {translate(dictionary.findUs)}
          </span>

          <SocialButton
            href={"https://www.linkedin.com/company/nord-agri/"}
            icon={<Linkedin />}
            target={"_blank"}
          >
            Linked In
          </SocialButton>

          <SocialButton
            href={"https://www.facebook.com/nordagripeat/"}
            icon={<Facebook />}
            target={"_blank"}
          >
            Facebook
          </SocialButton>

          <SocialButton
            href={"https://www.youtube.com/channel/UCS59vzRTlpj6vlWg2e5sj0g"}
            icon={<Youtube />}
            target={"_blank"}
          >
            Youtube
          </SocialButton>

          <SocialButton href={"/contacts#write"} icon={<Email />}>
            {translate(dictionary.email)}
          </SocialButton>
        </div>
      </div>
    </section>
  );
}
