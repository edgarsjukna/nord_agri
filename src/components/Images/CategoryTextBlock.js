export default function CategoryTextBlock({ heading, text, imageUrl }) {
  return (
    <div
      className={"w-full border"}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-col items-center justify-center h-full text-center p-10">
        <h2 className="leading-tight">{heading}</h2>
        <span
          style={{ height: "4px" }}
          className="w-14 bg-na-green-dark rounded-full mt-8 mb-6"
        />
        <p className="text-lg">{text}</p>
      </div>
    </div>
  );
}
