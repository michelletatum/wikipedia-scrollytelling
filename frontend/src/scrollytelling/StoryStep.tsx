interface Props {
  title: string;
  children: React.ReactNode;
}

export default function StoryStep({
  title,
  children,
}: Props) {

  return (
    <div
      className="step"
      style={{
        minHeight: "75vh",
        padding: "50px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >

      <h3>{title}</h3>

      {children}

    </div>
  );
}