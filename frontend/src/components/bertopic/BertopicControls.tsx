
interface Props {
  viewMode: string;
  setViewMode: (value: string) => void;

  search: string;
  setSearch: (value: string) => void;

  hideOutliers: boolean;
  setHideOutliers: (value: boolean) => void;

  topTopics: string;
  setTopTopics: (value: string) => void;

  availableTopics: string[];

  // Readability slider
  // scoreThreshold: number;
  // setScoreThreshold: (value: number) => void;
  minScore: number;
  maxScore: number;

  // Article counts
  filteredCount: number;
  totalCount: number;
  readabilityPosition: number;
  setReadabilityPosition: (value: number) => void;
}

export default function BertopicControls(props: Props) {

  const buttonClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      active
        ? "bg-indigo-600 text-white"
        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
    }`;

  const scoreRange = props.maxScore - props.minScore;

  return (
    <div className="space-y-5">

      <h3 className="text-lg font-bold text-white">
        Explore the data
      </h3>

      {/* Search */}
      <div>

        <label className="block text-sm font-medium text-white mb-2">
          Select a topic
        </label>

        <select
          className="
            w-full border border-slate-600 rounded-lg
            px-3 py-2 text-sm bg-slate-800 text-white
            font-medium focus:ring-2 focus:ring-indigo-500
            focus:border-indigo-500
          "
          value={props.search}
          onChange={(e) => props.setSearch(e.target.value)}
        >

          <option value="" className="bg-slate-800 text-white">
            All topics
          </option>

          {props.availableTopics.map((topic) => (
            <option
              key={topic}
              value={topic}
              className="bg-slate-800 text-white"
            >
              {topic}
            </option>
          ))}

        </select>

      </div>

      {/* View mode */}
      <div>

        <h4 className="text-sm font-semibold mb-2 text-white">
          View mode
        </h4>

        <div className="flex flex-wrap gap-2">

          {["topic", "readability", "popularity"].map((mode) => (
            <button
              key={mode}
              style={{
                backgroundColor:
                  props.viewMode === mode ? "#6a0c96" : "#475569",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 16px",
                margin: "4px",
                cursor: "pointer",
                fontWeight: 600,
              }}
              className={buttonClass(props.viewMode === mode)}
              onClick={() => props.setViewMode(mode)}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}

        </div>

      </div>

      {/* Topic count */}
      <div>

        <h4 className="text-sm font-semibold mb-2 text-white">
          Topic count
        </h4>

        <div className="flex flex-wrap gap-2">

          {["20", "50", "all"].map((count) => (
            <button
              key={count}
              style={{
                backgroundColor: "#6a0c96",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 16px",
                margin: "4px",
                cursor: "pointer",
                fontWeight: 600,
              }}
              className={buttonClass(props.topTopics === count)}
              onClick={() => props.setTopTopics(count)}
            >
              {count === "all" ? "All" : `Top ${count}`}
            </button>
          ))}

        </div>

      </div>

      {/* Readability Score Slider */}
      <div className="border-t border-slate-600 pt-5">

        <div className="flex justify-between items-center mb-2">

          <h4 className="text-sm font-semibold text-white">
            Readability Score
          </h4>

          {/* <span className="text-sm font-bold text-violet-300 tabular-nums">
  {props.scoreThreshold.toFixed(2)}
</span> */}

        </div>

       <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={props.readabilityPosition}
          onChange={(e) =>
            props.setReadabilityPosition(Number(e.target.value))
          }
          className="
            w-full h-2 rounded-lg appearance-none
            cursor-pointer accent-violet-500
            bg-slate-600
          "
        />

       <div className="flex justify-between text-xs text-slate-400 mt-2">
        <span>Least readable</span>
        <span>All articles</span>
        <span>Most readable</span>
      </div>

        <div className="mt-3 bg-slate-800 rounded-lg p-3">
          <p className="text-sm text-white font-medium">
            {props.filteredCount.toLocaleString()} /{" "}
            {props.totalCount.toLocaleString()} articles
          </p>
        </div>

      </div>


      {/* Outliers */}
      <div className="border-t border-slate-600 pt-5">

        <label className="flex items-center gap-3 text-sm text-slate-200 cursor-pointer">

          <input
            type="checkbox"
            checked={props.hideOutliers}
            onChange={(e) =>
              props.setHideOutliers(e.target.checked)
            }
            className="w-4 h-4 accent-indigo-600"
          />

          Hide Uncategorized (Topic -1)

        </label>

      </div>

    </div>
  );
}
