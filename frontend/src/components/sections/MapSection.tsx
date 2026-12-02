import SectionContainer from "../SectionContainer";

export default function MapSection() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        marginLeft: "calc(50% - 50vw)",
        overflow: "hidden"
      }}
    >
      <iframe
        src="/article_map.html"
        title="Article Locations Around the World"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block"
        }}
      />
    </div>
  );
}
