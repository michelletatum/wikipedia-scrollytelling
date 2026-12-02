import SectionContainer from "../SectionContainer";

const stats = [
  {
    value: "15,400",
    label: "Total Items Collected",
    color: "bg-indigo-500",
    icon: "database",
  },
  {
    value: "14,776",
    label: "Items After Processing",
    color: "bg-cyan-500",
    icon: "check-circle",
  },
  {
    value: "1,967",
    label: "Articles with Coordinates",
    color: "bg-amber-500",
    icon: "map-pin",
  },
];

const articleLengths = [
  {
    label: "Short Articles",
    value: 4652,
    percentage: 31.48,
    color: "bg-sky-500",
  },
  {
    label: "Medium Articles",
    value: 5591,
    percentage: 37.84,
    color: "bg-violet-500",
  },
  {
    label: "Long Articles",
    value: 4533,
    percentage: 30.68,
    color: "bg-emerald-500",
  },
];

const readabilityStats = [
  { value: "44.62", label: "Average Flesch Score" },
  { value: "14.04", label: "Average SMOG Score" },
  { value: "3,729", label: "Average Article Length (Words)" },
];

export default function DataSection() {
  return (
    <SectionContainer
      title="The Dataset"
      id="data"
      visual={
        <div className="w-full space-y-4">

          {/* Main statistics */}
          <div className="grid grid-cols-3 gap-2">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="min-w-0 bg-slate-800 border border-slate-700 rounded-xl p-3 flex flex-col items-center justify-center"
              >
                <span className="text-xl sm:text-2xl font-bold text-white">
                  {stat.value}
                </span>

                <span className="text-slate-300 mt-1 text-xs text-center leading-tight">
                  {stat.label}
                </span>

                <div
                  className={`mt-3 w-8 h-1 rounded-full ${stat.color}`}
                />
              </div>
            ))}
          </div>

          {/* Article distribution */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h4 className="text-white font-semibold text-sm mb-4">
              Article Length Distribution
            </h4>

            <div className="flex h-5 w-full rounded-full overflow-hidden bg-slate-700">
              {articleLengths.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all duration-700`}
                  style={{ width: `${item.percentage}%` }}
                  title={`${item.label}: ${item.value}`}
                />
              ))}
            </div>

            <div className="space-y-3 mt-4">
              {articleLengths.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-sm ${item.color}`}
                      />
                      <span className="text-slate-300">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-white font-medium">
                      {item.value.toLocaleString()} (
                      {item.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Readability statistics */}
          {/* <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h4 className="text-white font-semibold text-sm mb-3">
              Readability & Article Characteristics
            </h4>

            <div className="grid grid-cols-3 gap-2">
              {readabilityStats.map((item) => (
                <div
                  key={item.label}
                  className="text-center min-w-0"
                >
                  <p className="text-lg sm:text-xl font-bold text-cyan-400">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div> */}

        </div>
      }
    >
      <div className="space-y-7 text-slate-700">

        {/* Introduction */}
        <div>
          {/* <h3 className="text-lg font-semibold text-white mb-2">
            Dataset Overview
          </h3> */}

          <p className="leading-relaxed">
            15,400 Wikipedia articles were initially
            collected for analysis. Following the data processing
            and cleaning steps, 14,776 articles remained in the
            final dataset.
          </p>
        </div>

        {/* API Sources */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Data Sources
          </h3>

          <div className="space-y-4">

            {/* Action API */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
                  {/* <span className="text-lg">📚</span> */}
                </div>

                <h4
                  className="font-semibold"
                  style={{
                    color: "#0f172a",
                    opacity: 1,
                    visibility: "visible",
                  }}
                >
                  Wikimedia Action API
                </h4>
              </div>

              <p className="text-sm leading-relaxed mb-3">
                Used to retrieve Wikipedia article metadata
                and content required for the analysis.
              </p>

              <ul className="grid grid-cols-2 gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">•</span>
                  Article Length
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">•</span>
                  Article Age
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">•</span>
                  Article Text
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-indigo-500">•</span>
                  Geographic Coordinates
                </li>
              </ul>

              <a
                href="https://www.mediawiki.org/wiki/API:Main_page"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-indigo-600 hover:underline"
              >
                API Documentation
              </a>
            </div>

            {/* Pageviews API */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-cyan-100 text-cyan-600 p-2 rounded-lg">
                  {/* <span className="text-lg"></span> */}
                </div>

                  <h4
                  className="font-semibold"
                  style={{
                    color: "#0f172a",
                    opacity: 1,
                    visibility: "visible",
                  }}
                >
                  Wikimedia Pageviews API
                </h4>
              </div>

              <p className="text-sm leading-relaxed mb-3">
                Used to retrieve article popularity and
                readership information.
              </p>

              <ul className="text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-cyan-500">•</span>
                  Total Article Views (2015–2025)
                </li>
              </ul>

              <a
                href="https://wikitech.wikimedia.org/wiki/Analytics/AQS/Pageviews"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-cyan-600 hover:underline"
              >
                API Documentation
              </a>
            </div>

          </div>
        </div>

        {/* Descriptive Statistics */}
        <div>
          <h3 className="text-lg font-semibold text-slate-100 mb-3">
            Descriptive Statistics
          </h3>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-3 font-semibold text-slate-800">
                    Feature
                  </th>
                  <th className="text-right p-3 font-semibold text-slate-800">
                    Value
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 bg-white">
                {[
                  ["Total Items", "15,400"],
                  ["Items After Processing", "14,776"],
                  ["Short Articles", "4,652"],
                  ["Medium Articles", "5,591"],
                  ["Long Articles", "4,533"],
                  ["Articles with Coordinates", "1,967"],
                ].map(([label, value]) => (
                  <tr key={label}>
                    <td className="p-3 text-slate-600">
                      {label}
                    </td>
                    <td className="p-3 text-right font-semibold text-slate-700">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </SectionContainer>
  );
}
