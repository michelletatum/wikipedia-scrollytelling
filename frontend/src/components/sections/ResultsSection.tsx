
import { useEffect, useState } from "react";
import SectionContainer from "../SectionContainer";

// ==========================================
// 1. DATA
// ==========================================

const fleschBuckets = [
  { label: "Very difficult", count: 1673, percent: 11.32, color: "bg-rose-700" },
  { label: "Difficult", count: 8050, percent: 54.48, color: "bg-rose-500" },
  { label: "Fairly difficult", count: 3951, percent: 26.74, color: "bg-amber-500" },
  { label: "Standard", count: 1004, percent: 6.79, color: "bg-emerald-500" },
  { label: "Fairly easy", count: 94, percent: 0.64, color: "bg-teal-500" },
  { label: "Easy", count: 3, percent: 0.02, color: "bg-cyan-500" },
  { label: "Very easy", count: 1, percent: 0.01, color: "bg-sky-500" },
];

const smogBuckets = [
  { label: "Very difficult", count: 564, percent: 3.82, color: "bg-rose-700" },
  { label: "Difficult", count: 3772, percent: 25.53, color: "bg-rose-500" },
  { label: "Fairly difficult", count: 8409, percent: 56.91, color: "bg-amber-500" },
  { label: "Standard", count: 1996, percent: 13.51, color: "bg-emerald-500" },
  { label: "Fairly easy", count: 33, percent: 0.22, color: "bg-teal-500" },
  { label: "Easy", count: 2, percent: 0.01, color: "bg-cyan-500" },
  { label: "Very easy", count: 0, percent: 0, color: "bg-sky-500" },
];

const coefficients = [
  {
    name: "Flesch",
    value: 0.2422,
    error: 0.0662,
    t: 3.6592,
    p: "0.0003",
    color: "bg-sky-500",
  },
  {
    name: "SMOG",
    value: 0.3192,
    error: 0.0649,
    t: 4.9188,
    p: "<0.0001",
    color: "bg-violet-500",
  },
  {
    name: "TTR",
    value: -0.5804,
    error: 0.0211,
    t: -27.4499,
    p: "<0.0001",
    color: "bg-rose-500",
  },
];

// ==========================================
// 2. SCROLL IMAGE DATA
// Replace placeholder filenames with actual files
// ==========================================

const visualSlides = [
  {
    id: "overview",
    image: "/images/readability_landscape_scatter.png",
  },
  {
    id: "distributions",
    image: "/images/readability_landscape_scatter.png",
  
  },
  {
    id: "regression",
    image: "/images/text_characteristics_scatter.png",
   
  },
  {
    id: "characteristics",
    image: "/images/text_characteristics_scatter.png",
    
  },
  {
    id: "entities",
    image: "/images/text_characteristics_scatter.png",
  },
  {
    id: "topics",
    image: "/images/text_characteristics_scatter.png",
  },

  {
    id: "answer",
    // image: "/images/text_characteristics_scatter.png",
  },
];

// ==========================================
// 3. DISTRIBUTION CHART
// ==========================================

function DistributionChart({ title, buckets }: any) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
      <h4 className="text-white font-semibold mb-4 text-sm">
        {title}
      </h4>

      <div className="flex h-4 w-full rounded-full overflow-hidden bg-slate-700">
        {buckets.map((item: any) => (
          <div
            key={item.label}
            className={item.color}
            style={{ width: `${item.percent}%` }}
            title={`${item.label}: ${item.percent}%`}
          />
        ))}
      </div>

      <div className="space-y-3 mt-5">
        {buckets.map((item: any) => (
          <div key={item.label}>
            <div className="flex justify-between gap-2 text-xs mb-1">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-sm ${item.color}`} />
                <span className="text-slate-300">
                  {item.label}
                </span>
              </div>

              <span className="text-white font-medium whitespace-nowrap">
                {item.count.toLocaleString()} ({item.percent}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 4. REGRESSION CHART
// ==========================================

function CoefficientChart() {
  const maxMagnitude = 0.65;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
      <h4 className="text-white font-semibold mb-1">
        Readability Regression Coefficients
      </h4>

      <p className="text-xs text-slate-400 mb-5">
        Standardized regression coefficients
      </p>

      <div className="space-y-6">
        {coefficients.map((item) => {
          const width = Math.abs(item.value) / maxMagnitude * 50;

          return (
            <div key={item.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-200 font-medium">
                  {item.name}
                </span>

                <span className="text-white font-semibold">
                  {item.value.toFixed(4)}
                </span>
              </div>

              <div className="relative h-5 bg-slate-700 rounded-md">
                <div className="absolute left-1/2 top-0 h-full w-px bg-slate-400 z-10" />

                <div
                  className={`absolute top-0 h-full rounded-sm ${item.color}`}
                  style={{
                    width: `${width}%`,
                    left: item.value >= 0 ? "50%" : `${50 - width}%`,
                  }}
                />
              </div>

              <p className="text-xs text-slate-400 mt-1">
                p = {item.p}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-xs text-slate-400 mt-4">
        <span>Negative</span>
        <span>0</span>
        <span>Positive</span>
      </div>
    </div>
  );
}

// ==========================================
// 5. STICKY SCROLL VISUAL
// ==========================================


function KeyFeaturesVisual() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    visualSlides.forEach((slide, index) => {
      const element = document.getElementById(slide.id);

      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSlide(index);
          }
        },
        {
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-0 overflow-hidden bg-slate-950">

      {visualSlides.map((item, index) => (
        <img
          key={item.id}
          src={item.image}
          // alt={item.alt || item.id}
          className={`
            absolute inset-0
            w-full h-full
            object-contain
            transition-opacity duration-700 ease-in-out
            ${activeSlide === index ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}

    </div>
  );
}

export default function ResultsSection() {
  return (
    <SectionContainer
      title="Results"
      id="results"
      visual={<KeyFeaturesVisual />}
    >
      <div className="space-y-16 text-slate-700">

        {/* 1. READABILITY OVERVIEW */}
        <div id="overview">

          <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Readability Overview
          </h3>

          <p className="text-slate-100">
            Most Wikipedia articles were rated difficult to read.
            Only 7.46% of articles were standard or easier according
            to Flesch, compared with 13.74% according to SMOG.
          </p>

          <p className="text-slate-100">
            Average scores were 41.80 for Flesch, 14.37 for SMOG,
            and 0.411 for lexical diversity (TTR).
          </p>

          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4">
              <p className="text-2xl font-bold text-sky-700">7.46%</p>
              <p className="text-xs text-slate-600 mt-1">
                Flesch: standard or easier
              </p>
            </div>

            <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
              <p className="text-2xl font-bold text-violet-700">13.74%</p>
              <p className="text-xs text-slate-600 mt-1">
                SMOG: standard or easier
              </p>
            </div>
          </div>
        </div>

        {/* 2. READABILITY DISTRIBUTIONS */}
        <div id="distributions">

          {/* <h3 className="text-xl font-semibold text-slate-100 mb-3">
            Readability Distributions
          </h3> */}

          <p className="mb-4 text-slate-100">
            Both metrics indicate that the majority of articles
            fall within the difficult or fairly difficult categories.
          </p>

          <div className="space-y-4">
            <DistributionChart
              title="Flesch Reading Ease"
              buckets={fleschBuckets}
            />

            <DistributionChart
              title="SMOG Readability"
              buckets={smogBuckets}
            />
          </div>
        </div>


        {/* 4. REGRESSION RESULTS */}
        <div id="regression">


          <CoefficientChart />

          <p className="text-sm mt-4 text-slate-100">
            Despite statistical significance, the relationships
            involving Flesch and SMOG appeared relatively weak
            when visualized against readership. 
          </p>
        </div>

        
{/* 5. TEXT CHARACTERISTICS */}
<div id="characteristics">

  <h3 className="text-xl font-semibold text-slate-100 mb-3">
    The Good, the Bad, and the Ugly
  </h3>

 
  {/* TOP 5 BEST ARTICLES */}
  <h3 className="text-xl font-semibold text-green-400 mb-3">
    Best Articles
  </h3>

  <div className="overflow-x-auto mb-8 rounded-xl border border-slate-700">
    <table className="w-full text-sm text-left text-slate-300">
      <thead className="bg-slate-800 text-slate-100">
        <tr>
          <th className="px-4 py-3">Article Title</th>
          <th className="px-4 py-3">Flesch</th>
          <th className="px-4 py-3">SMOG</th>
          <th className="px-4 py-3">TTR</th>
          <th className="px-4 py-3">Overall Score</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-700">
        {[
          ["List of lakes of Ouachita County, Arkansas", 8.087416, 5.192302, 0.347826, 3.547873],
          ["World Chess Championship 1981", 9.307517, 5.737835, 0.417553, 2.759644],
          ["List of compositions by Jan Ladislav Dussek", 9.849017, 8.335842, 0.152914, 2.720630],
          ["NCAA Division I men's basketball tournament upsets", 9.684263, 8.373194, 0.253012, 2.565809],
          ["Bigha", 9.889083, 7.976526, 0.250812, 2.537072]
        ].map((article, index) => (
          <tr key={index} className="hover:bg-slate-800/70">
            <td className="px-4 py-3 font-medium text-slate-100">
              {article[0]}
            </td>
            <td className="px-4 py-3">{Number(article[1]).toFixed(2)}</td>
            <td className="px-4 py-3">{Number(article[2]).toFixed(2)}</td>
            <td className="px-4 py-3">{Number(article[3]).toFixed(3)}</td>
            <td className="px-4 py-3 font-semibold text-green-400">
              {Number(article[4]).toFixed(3)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* TOP 5 WORST ARTICLES */}
  <h3 className="text-xl font-semibold text-red-400 mb-3">
    Worst Articles
  </h3>

  <div className="overflow-x-auto mb-6 rounded-xl border border-slate-700">
    <table className="w-full text-sm text-left text-slate-300">
      <thead className="bg-slate-800 text-slate-100">
        <tr>
          <th className="px-4 py-3">Article Title</th>
          <th className="px-4 py-3">Flesch</th>
          <th className="px-4 py-3">SMOG</th>
          <th className="px-4 py-3">TTR</th>
          <th className="px-4 py-3">Score</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-700">
        {[
          ["Outline of Catalonia", 23.239954, 39.867497, 0.382609, -8.526619],
          ["List of royal marriages to commoners", 23.857597, 35.835646, 0.476190, -8.416177],
          ["List of college towns", 23.455667, 37.048690, 0.436858, -8.326764],
          ["List of Malay College Kuala Kangsar alumni", 23.576782, 35.140875, 0.374426, -7.958647],
          ["Q (disambiguation)", 22.606343, 34.896838, 0.470043, -7.697575]
        ].map((article, index) => (
          <tr key={index} className="hover:bg-slate-800/70">
            <td className="px-4 py-3 font-medium text-slate-100">
              {article[0]}
            </td>
            <td className="px-4 py-3">{Number(article[1]).toFixed(2)}</td>
            <td className="px-4 py-3">{Number(article[2]).toFixed(2)}</td>
            <td className="px-4 py-3">{Number(article[3]).toFixed(3)}</td>
            <td className="px-4 py-3 font-semibold text-red-400">
              {Number(article[4]).toFixed(3)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

</div>


 
{/* 6. NAMED ENTITY ANALYSIS */}
<div id="entities">

  <h3 className="text-xl font-semibold text-slate-100 mb-3">
    Named Entity Analysis
  </h3>

  <p className="text-slate-100">
    A correlation analysis indicated a mild positive relationship
    between total entity counts and readership. The following
    chart compares the average overall scores of the most
    frequent entity in each category.
  </p>

  <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mt-4">

    <h4 className="text-sm font-semibold text-slate-100 mb-4">
      Average Overall Score by Top Entity
    </h4>

    {[
      { category: "Persons", entity: "James", score: 0.244 },
      { category: "Locations", entity: "United States", score: -0.033 },
      { category: "Events", entity: "World War II", score: -0.043 },
      { category: "Organizations", entity: "BC", score: -0.109 }
    ].map((item) => {
      const width = Math.abs(item.score) / 0.30 * 50;

      return (
        <div key={item.category} className="flex items-center gap-3 mb-3">

          <div className="w-28 shrink-0">
            <p className="text-xs text-slate-400">{item.category}</p>
            <p className="text-sm text-slate-100 font-medium truncate">
              {item.entity}
            </p>
          </div>

          <div className="flex-1 relative h-5 bg-slate-700 rounded">
            <div className="absolute left-1/2 h-full w-px bg-slate-400 z-10" />

            <div
              className={`absolute top-0 h-full rounded ${
                item.score >= 0 ? "bg-emerald-500" : "bg-rose-500"
              }`}
              style={{
                width: `${width}%`,
                left: item.score >= 0 ? "50%" : `${50 - width}%`
              }}
            />
          </div>

          <span className={`w-14 text-right text-xs font-semibold ${
            item.score >= 0 ? "text-emerald-400" : "text-rose-400"
          }`}>
            {item.score.toFixed(3)}
          </span>

        </div>
      );
    })}

    <div className="flex justify-between ml-[116px] mr-[68px] text-[10px] text-slate-500">
      <span>-0.30</span>
      <span>0</span>
      <span>+0.30</span>
    </div>

  </div>

  <p className="text-sm mt-3 text-slate-100">
    Articles containing "James" had the highest average overall score (0.244),
    while articles containing "BC" had the lowest (-0.109). These associations
    do not establish causation.
  </p>

</div>

{/* 7. RQ?? */}
  <div id="answer">

    <h3 className="text-xl font-semibold text-slate-100 mb-3">
      Did we answer the research questions?
    </h3>

    <p className="text-slate-100">
      The analysis suggests that the selected readability characteristics are associated with
       readership of Wikipedia articles, but the relationships, positive or negative, are relatively weak.
    </p>

    {/* <p className="text-sm mt-3">
      The most readable topics were "Roads & Transportation" and "Physics & Mathematics",
      while the least readable topics were "Lists of Deaths" and "European Municipal Geography". 
    </p> */}
    <p className="text-sm mt-3 text-slate-100">
      Of the top 20 most readable topics, only 3 overlapped with the top 20 most popular topics 
      (NFL Team Seasons, Professional Wrestling, and Scuba Diving).
    </p>

    <p className="text-sm mt-3 text-slate-100">
      The most readable topics did not overlap significantly with the most popular topics,
      suggesting that topic popularity and readability are not strongly related.
    </p>


  </div>


        
      </div>
    </SectionContainer>
  );
}
