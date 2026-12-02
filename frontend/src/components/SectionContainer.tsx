
interface Props {
  title: string;
  children: React.ReactNode;
  visual?: React.ReactNode;
  id?: string;
}



export default function SectionContainer({
  title,
  children,
  visual,
  id,
}: Props) {
  return (
    <section
      id={id}
      className="relative isolate w-full min-h-screen"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">

        {/* LEFT: Scrolling narrative */}
        <div className="relative z-10 px-6 py-16 lg:px-16 lg:py-32">
          <div className="max-w-xl mx-auto">

            <h2 className="text-4xl lg:text-5xl font-bold mb-10">
              {title}
            </h2>

            <div className="space-y-8 text-lg leading-relaxed">
              {children}
            </div>

          </div>
        </div>

        {/* RIGHT: Sticky visual */}
        {visual && (
          <div className="relative hidden lg:block">

            <div className="
              sticky top-0
              h-screen
              w-full
              flex items-center justify-center
              bg-slate-950
              overflow-hidden
            ">
              <div className="w-full h-full relative">
                {visual}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
