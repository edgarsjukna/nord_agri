import cx from "classnames";
export default function H3Green({ children, classNames, textSize }) {
  return (
    <div className={cx(classNames, "w-full")}>
      <h3
        style={{
          paddingLeft: "1.4em",
          paddingRight: "1.4em",
          paddingTop: "0.7em",
          paddingBottom: "0.6em",
        }}
        className={cx(textSize ? textSize : "text-base", "w-full text-center md:text-left md:w-auto font-bold inline-block uppercase rounded-full bg-na-green-light text-na-green-dark")}
      >
        {children}
      </h3>
    </div>
  );
}
