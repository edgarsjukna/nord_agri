import React from "react";
import Link from "next/link";
import Image from "next/image";
import { isEmpty } from "lodash";
import { useRouter } from "next/router";
import Copyright from "./Copyright";

import translate from "../../utils/miscellaneous";
import { dictionary } from "../../translations";
import ContactForm from "../Contacts";

export default function Footer({ footerMenu }) {
  const { locale, asPath } = useRouter();

  if (isEmpty(footerMenu)) {
    return <div>Footer menu itams not found</div>;
  }

  const contactFormStyles = {
    allInputClasses:
      "rounded-sm px-5 bg-white bg-opacity-5 placeholder-white placeholder-opacity-30",
    lineTextInputClasses: "h-12",
    textInputClasses: "h-30 max-h-60 pt-4",
    labelClasses: "mb-2 opacity-60",
    errorInputClasses: "border-red-600 focus:border-red-600",
    errorTextClasses: "my-2 text-white-300 text-xs",
    buttonWrapper: "flex justify-start",
    button:
      "rounded-full bg-na-green-dark text-white text-sm font-semibold px-8 py-3 uppercase mt-6",
    hasBeenSendMessage: "text-sm bg-white text-na-gray-dark text-center",
  };

  return (
    <footer className="text-white xl:text-footer leading-loose text-center xl:text-left bg-na-gray-dark pt-12 pb-1">
      <div className="flex flex-col mx-auto px-10 xl:px-24 ">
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
            <div className="w-full mt-4 mb-10">
              <p>{translate(dictionary.phoneNumber)}</p>
              <p>{translate(dictionary.officeAddress)}</p>
              <p>{translate(dictionary.emailAddress)}</p>
            </div>
          </div>
          {/* 2 col */}
          <div className="w-full xl:leading-7 xl:w-3/12 xl:pl-2">
            {/* <ul className="xl:grid xl:grid-flow-col xl:grid-cols xl:grid-rows-4"> */}
            <ul>
              {isEmpty(footerMenu?.edges) ? (
                <div>{locale.toUpperCase()} menu itams not found</div>
              ) : (
                footerMenu?.edges.map((item) => (
                  <React.Fragment key={item?.node?.id}>
                    <li className="py-2 xl:py-0">
                      <Link href={item?.node?.path}>
                        <a className="opacity-60 hover:opacity-100 transition-opacity duration-200">
                          {item?.node?.label}
                        </a>
                      </Link>
                    </li>
                    {!isEmpty(item?.node?.childItems?.edges) &&
                      item?.node?.childItems?.edges.map((childItem) => (
                        <li key={childItem?.node?.id} className="py-2 xl:py-0">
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
            <div className="flex flex-grow mr-0 xl:mr-10 mb-4 xl:mb-0">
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
