import React from "react";
import Link from "next/link";
import Image from "next/image";
import { isEmpty } from "lodash";
import { useRouter } from "next/router";
import Copyright from "./Copyright";

import translate from "../../utils/miscellaneous";
import { dictionary } from "../../translations";
import ContactForm from "../Contacts";
import Facebook from "../Icons/social/Facebook";
import Linkedin from "../Icons/social/Linkedin";
import Youtube from "../Icons/social/Youtube";

export default function Footer({ footerMenu }) {
  const { locale, asPath } = useRouter();

  if (isEmpty(footerMenu)) {
    return <div>Footer menu itams not found</div>;
  }

  const contactFormStyles = {
    allInputClasses:
      "rounded-sm px-5 bg-white bg-opacity-5 placeholder-white placeholder-opacity-30 border border-white border-opacity-0 focus:border-opacity-20",
    lineTextInputClasses: "h-14 text-center xl:text-left xl:h-11",
    textInputClasses: "h-36 max-h-60 pt-4 text-center xl:text-left",
    labelClasses: "mb-4 md:mb-2 opacity-60",
    errorInputClasses: "border-red-600",
    errorTextClasses: "my-2 text-white-300 text-xs",
    buttonWrapper: "flex justify-start",
    button:
      "mx-auto xl:mx-0 rounded-full bg-na-green-dark text-white text-sm font-semibold px-8 py-3 uppercase mt-6",
    hasBeenSendMessage: "text-sm border border-white text-white text-center",
  };

  return (
    <footer className="text-white xl:text-footer leading-loose text-center xl:text-left bg-img-dark-vawes-2 bg-cover pt-12 pb-1">
      <div className="flex flex-col mx-auto px-10 xl:px-24">
        <div className="flex flex-col xl:flex-row pb-2 mb-8">
          {/* 1 col */}
          <div className="opacity-100 mt-6 xl:mt-0 xl:w-3/12 xl:pr-4">
            <Link href={"/"}>
              <a>
                <Image
                  src="/na-logo-white.svg"
                  alt={"Nord Agri"}
                  width={192}
                  height={54}
                />
              </a>
            </Link>
            <div className="w-full mt-4 mb-4">
              <p className="pb-1">{translate(dictionary.phoneNumber)}</p>
              <p className="pb-1">{translate(dictionary.officeAddress)}</p>
              <Link href="/contacts#write">
                <a target="_blank" className="block">
                  <p className="pb-1">{translate(dictionary.emailAddress)}</p>
                </a>
              </Link>

              {/* <p>{translate(dictionary.emailAddress)}</p> */}
            </div>
            <div className="flex flex-row justify-center xl:justify-start mb-14">
              <Link href="https://www.linkedin.com/company/nord-agri/">
                <a target="_blank" className="flex items-center">
                  <div className="w-8 h-8 fill-current text-white mr-4">
                    <Linkedin />
                  </div>
                </a>
              </Link>
              <Link href="https://www.facebook.com/nordagripeat/">
                <a target="_blank" className="flex items-center">
                  <div className="w-8 h-8 fill-current text-white mr-4">
                    <Facebook />
                  </div>
                </a>
              </Link>
              <Link href="https://www.youtube.com/channel/UCS59vzRTlpj6vlWg2e5sj0g">
                <a target="_blank" className="flex items-center">
                  <div className="w-8 h-8 fill-current text-white mr-0">
                    <Youtube />
                  </div>
                </a>
              </Link>
            </div>
          </div>
          {/* 2 col */}
          <div className="w-full xl:leading-7 xl:w-3/12 xl:pl-2 mb-10 xl:mb-0">
            {/* <ul className="xl:grid xl:grid-flow-col xl:grid-cols xl:grid-rows-4"> */}
            <ul className="border-t border-b border-white border-opacity-20 xl:border-none py-10 xl:py-0">
              {isEmpty(footerMenu?.edges) ? (
                <div>{locale.toUpperCase()} menu itams not found</div>
              ) : (
                footerMenu?.edges.map((item) => (
                  <React.Fragment key={item?.node?.id}>
                    <li className="block mb-4">
                      <Link href={item?.node?.path}>
                        <a className="opacity-60 hover:opacity-100 transition-opacity duration-200">
                          {item?.node?.label}
                        </a>
                      </Link>
                    </li>
                    {!isEmpty(item?.node?.childItems?.edges) &&
                      item?.node?.childItems?.edges.map((childItem) => (
                        <li key={childItem?.node?.id} className="block mb-4">
                          <Link href={childItem?.node?.path}>
                            <a className="opacity-60 hover:opacity-100 transition-opacity duration-200">
                              {childItem?.node?.label}
                            </a>
                          </Link>
                        </li>
                      ))}
                  </React.Fragment>
                ))
              )}
            </ul>
            {/* </ul> */}
          </div>
          {/* 3 col */}
          <div className="xl:w-6/12 xl:pl-2">
            <ContactForm styles={contactFormStyles} />
          </div>
        </div>
        <div className=" py-10 border-t border-b border-white border-opacity-10">
          <div className="flex flex-col xl:flex-row mx-auto max-w-screen-xl">
            <div className="flex flex-grow justify-center mb-8 mr-0 xl:mr-10 xl:mb-0">
              <Image src="/eraf.svg" alt={"ERAF"} width={383} height={80} />
            </div>
            <p className="w-full text-xs leading-normal opacity-50">
              {translate(dictionary.footerERAFtext)}
            </p>
          </div>
        </div>
        <Copyright />
      </div>
    </footer>
  );
}
