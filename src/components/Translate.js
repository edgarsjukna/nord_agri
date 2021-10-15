import { useRouter } from "next/router";

export default function Translate({ text }) {
  const { locale, defaultLocale } = useRouter();

  const translation = text[locale];

  if (translation === undefined) {
    return <span className="bg-red-400 text-white">Translation not found</span>;
  }

  return <>{translation}</>;
}
