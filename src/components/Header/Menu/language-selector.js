import Link from "next/link";

const LanguageSelector = ({ languages, locale }) => {
  return (
    <ul className="absolute z-50 top-0 right-0 text-sm bg-yellow-300 text-black opacity-50">
      {languages.map((item) =>
        locale === item?.slug ? null : (
          <li key={item?.id}>
            <Link href={asPath} locale={slugsitem?.slug}>
              <a>
                Switch to: <span className="font-semibold">{item?.name}</span>
              </a>
            </Link>
          </li>
        )
      )}
    </ul>
  );
};

export default LanguageSelector;
