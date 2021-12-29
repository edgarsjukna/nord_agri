import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import { useRouter } from "next/router";
import Link from "next/link";

export default function CookiesInfo() {
  const [visible, setVisible] = useState(false);
  const cookieName = "na-cookies-2108232014";
  const cookies = new Cookies();
  const router = useRouter();
  const days = 150;

  useEffect(() => {
    // SHow message box in each page if user not agree
    if (!cookies.get(cookieName)) {
      setVisible(true);
      document.body.style.overflow = "hidden";
    }
  }, [router.asPath]);

  // Hide message in this page
  const toggleVisible = () => {
    setVisible(false);
    document.body.style.overflow = "auto";
  };

  // Add cookies
  const setCookies = () => {
    if (!cookies.get(cookieName)) {
      // Set expire date
      let expireDate = new Date();
      expireDate.setDate(new Date().getDate() + days);

      cookies.set(cookieName, true, {
        path: "/",
        expires: expireDate,
      });
      toggleVisible();
      // console.log("cookies added!", "Exp. date: ", expireDate);
    }
  };

  return !cookies.get(cookieName) && visible ? (
    <div className="fixed z-50 top-0 bottom-0 left-0 right-0 bg-black bg-opacity-20">
      <div className="fixed bg-white shadow-lg-top bottom-0 w-full h-auto">
        <div className="px-6 py-8 mx-auto max-w-screen-xl text-sm text-center leading-relaxed">
          <p className="font-semibold">
            Please be advised that the website of Nord Agri uses cookies to
            collect data, to build statistics in order to improve the quality of
            our website.
          </p>
          <p>
            Our cookies can be accepted or rejected by clicking on the buttons
            displayed. If you would like to find out more about our cookie
            policy, please click
            <Link href={"/cookie-policy"}>
              <a className="underline ml-1 text-na-green-dark">more details</a>
            </Link>
            .
          </p>
          <a
            onClick={setCookies}
            className="cursor-pointer inline-block rounded-full bg-na-green-dark text-white text-sm font-semibold px-10 py-3 mx-2 mt-6 uppercase"
          >
            Agree
          </a>
          <a
            onClick={toggleVisible}
            className="opacity-70 cursor-pointer inline-block rounded-full bg-na-gray-medium text-na-gray-dark text-sm font-semibold px-10 py-3 mx-2 mt-6 uppercase"
          >
            Close
          </a>
        </div>
      </div>
    </div>
  ) : null;
}
