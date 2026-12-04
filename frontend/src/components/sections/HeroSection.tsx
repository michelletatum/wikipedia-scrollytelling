// export default function HeroSection() {

//   return (

//     <section
//       className="
//       min-h-screen
//       flex
//       items-center
//       justify-center
//       bg-[#0f172a]
//       text-white"
//     >

//       <div>

//         <h1
//           className="
//           text-6xl
//           font-bold"
//         >

//           Beyond the Hyperlinks: Analyzing Wikipedia with Readability and Topic Models

//         </h1>

//         <p
//           className="mt-5"
//         >
//           What article readability characteristics are associated with higher readership of Wikipedia articles?
//         </p>

//         <p
//           className="mt-5"
//         >
//           Which topics are most strongly associated with high readability, and do these topics have any similarities with high readership topics?  
//         </p>

//         <h4>
//           Created for CS 5909 Natural Language Processing
//         </h4>

//         <h4>
//           To follow along, visit: mtatum.w3.uvm.edu
//          </h4>
//       </div>

//     </section>
//   );
// }

export default function HeroSection() {
  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
        bg-gradient-to-br
        from-slate-950
        via-slate-900
        to-indigo-950
        text-white
        px-8
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl text-center">
        <span
          className="
            inline-block
            rounded-full
            border
            border-indigo-400/30
            bg-indigo-500/10
            px-4
            py-2
            text-sm
            font-medium
            tracking-wide
            text-indigo-200
          "
        >
          CS 5909 • Natural Language Processing
        </span>

        <h1
          className="
            mt-8
            text-5xl
            font-extrabold
            leading-tight
            md:text-7xl
          "
        >
          Beyond the{" "}
          <span className="text-blue-400">Hyperlinks</span>
          <br />
          Analyzing Wikipedia with
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Readability & Topic Models
          </span>
        </h1>

        {/* <p
          className="
            mx-auto
            mt-8
            max-w-3xl
            text-xl
            text-slate-300
            leading-relaxed
          "
        >
          Exploring how readability influences Wikipedia readership
          and identifying the topics most strongly associated with
          highly readable and highly viewed articles.
        </p> */}

        {/* <div
          className="
            mt-10
            flex
            flex-col
            items-center
            justify-center
            gap-4
            text-slate-300
            md:flex-row
          "
        >
          <div className="rounded-lg border border-slate-700 px-5 py-3">
            📖 Readability Analysis
          </div>

          <div className="rounded-lg border border-slate-700 px-5 py-3">
            🧠 Topic Modeling
          </div>

          <div className="rounded-lg border border-slate-700 px-5 py-3">
            📈 Readership Insights
          </div>
        </div> */}

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {/* <a
            href="#analysis"
            className="
              rounded-xl
              bg-indigo-600
              px-6
              py-3
              font-semibold
              transition
              hover:bg-indigo-500
            "
          >
            Explore the Analysis
          </a> */}

          <a
            href="https://mtatum.w3.uvm.edu"
            className="
              rounded-xl
              border
              border-slate-600
              px-6
              py-3
              font-semibold
              transition
              hover:border-slate-400
            "
          >
            Visit Project Site
          </a>
        </div>

        <p className="mt-10 text-sm text-slate-400">
          Created by Michelle Tatum • University of Vermont
        </p>
      </div>
    </section>
  );
}