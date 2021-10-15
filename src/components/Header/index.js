import Head from "next/head";

export default function Header({ children }) {
  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <header className="flex items-center justify-between flex-wrap bg-na-black ">
        { children }
      </header>
    </>
  );
}
