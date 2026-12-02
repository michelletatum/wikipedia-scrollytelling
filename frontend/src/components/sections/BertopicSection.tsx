import { useEffect, useState } from "react";
import scrollama from "scrollama";

import BertopicPlot from "../bertopic/BertopicPlot";
import BertopicControls from "../bertopic/BertopicControls";
import ArticleDrawer from "../bertopic/ArticleDrawer";

import { getUMAP } from "../../services/api";

import type { Article } from "../../types/Article";



interface StoryStepProps {
  title: string;
  children: React.ReactNode;
}

function StoryStep({ title, children }: StoryStepProps) {
  return (
    <div className="bertopic-step min-h-[90vh] flex flex-col justify-center py-16 lg:py-24">
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-4">
          BERTopic Explorer
        </p>

        <h3 className="text-3xl lg:text-4xl font-bold text-slate-100 mb-6">
          {title}
        </h3>

        <div className="text-lg leading-relaxed text-slate-200 space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function BertopicSection() {
  const [articles, setArticles] = useState<Article[]>([]);

  const [selectedArticle, setSelectedArticle] =
    useState<Article | null>(null);
  
  // Remove articles with missing age or view data
  // const validArticles = articles.filter(
  //   (article) =>
  //   article.article_age_days != null &&
  //   article.total_views_2015_2025 != null
  //   );
  

  const [viewMode, setViewMode] = useState("topic");

  const [search, setSearch] = useState("");

  const [hideOutliers, setHideOutliers] = useState(false);

  const [topTopics, setTopTopics] = useState("all");

  const [activeStep, setActiveStep] = useState(0);


  // Readability slider position (0–100)
  const [readabilityPosition, setReadabilityPosition] =
    useState(50);

  const getScoreRange = (values: (number | null | undefined)[]) => {
    const valid = values.filter(
      (v): v is number =>
        typeof v === "number" && Number.isFinite(v)
    );

    return {
      min: valid.length ? Math.min(...valid) : 0,
      max: valid.length ? Math.max(...valid) : 1,
    };
  };

  const readabilityRange = getScoreRange(
    articles.map(a => a.overall_score)
  );

  const popularityRange = getScoreRange(
    articles.map(a => a.age_adjusted_popularity)
  );


  // Load UMAP data when dataset filters change
  useEffect(() => {
    const loadArticles = async () => {
      const params: any = {};

      if (hideOutliers) {
        params.hide_outliers = true;
      }

      if (topTopics !== "all") {
        params.top_n = topTopics;
      }

      try {
        const result = await getUMAP(params);
        console.log("UMAP data received:", result.length);
        console.log("First article:", result[0]);
        console.log("Available article fields:", Object.keys(result[0]));
        setArticles(result);

        // Reset readability threshold when dataset changes
        setReadabilityPosition(50);
      } catch (err) {
        console.error("Error loading UMAP data:", err);
      }
    };

    loadArticles();
  }, [hideOutliers, topTopics]);

  // Initialise Scrollama
  useEffect(() => {
    const scroller = scrollama();

    scroller
      .setup({
        step: ".bertopic-step",
        offset: 0.6,
        progress: false,
      })
      .onStepEnter(({ index }) => {
        setActiveStep(index);
      });

    const handleResize = () => {
      scroller.resize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      scroller.destroy();
    };
  }, []);

  // Narrative steps control the plot view
  useEffect(() => {
    if (activeStep === 0) {
      setViewMode("topic");
    }

    if (activeStep === 1) {
      setViewMode("readability");
    }

    if (activeStep === 2) {
      setViewMode("popularity");
    }
  }, [activeStep]);





 // Calculate readability score distribution
const sortedScores = articles
  .map((article) => article.overall_score)
  .filter(
    (score): score is number =>
      typeof score === "number" &&
      Number.isFinite(score)
  )
  .sort((a, b) => a - b);

const minScore = sortedScores[0] ?? 0;
const maxScore = sortedScores[sortedScores.length - 1] ?? 1;

// Calculate percentile threshold
const percentileIndex =
  sortedScores.length > 0
    ? Math.round(
        (readabilityPosition / 100) *
        (sortedScores.length - 1)
      )
    : 0;

const currentThreshold =
  sortedScores[percentileIndex] ?? minScore;

// Filter articles
const filteredArticles = articles.filter((article) => {
  const matchesSearch =
    !search ||
    article.bertopic_label
      ?.toLowerCase()
      .includes(search.toLowerCase());

  const score = article.overall_score;

  if (
    typeof score !== "number" ||
    !Number.isFinite(score)
  ) {
    return false;
  }

  const matchesScore =
    readabilityPosition === 50
      ? true
      : readabilityPosition < 50
      ? score <= currentThreshold
      : score >= currentThreshold;

  return matchesSearch && matchesScore;
});

















  // Available topics
  const availableTopics = Array.from(
    new Set(
      articles
        .map((article) => article.bertopic_label)
        .filter((label): label is string => Boolean(label))
    )
  ).sort();

  return (
    <section
      id="bertopic"
      className="w-full bg-[#0f172a] text-slate-300"
    >
      {/* Section heading */}
      <div className="w-full px-6 lg:px-12 xl:px-16 pt-20 pb-12">

        <h2 className="text-4xl lg:text-6xl font-bold text-violet-200">
          BERTopic Explorer
        </h2>

        <p className="text-slate-200 mt-4 text-lg">
          Exploring {articles.length.toLocaleString()} articles
          through semantic topic modelling.
        </p>
        <p>
          Note: this BERTopic dataset includes the articles that were dropped from the analysis dataset due to missing age or view data.

        </p>

      </div>

      {/* Main scrollytelling layout */}
      <div
        className="
          grid grid-cols-1
          lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]
          2xl:grid-cols-[minmax(240px,0.8fr)_minmax(0,2fr)_minmax(250px,0.85fr)]
          gap-6 lg:gap-8
          px-6 lg:px-10 xl:px-14
          items-stretch
        "
      >

        {/* LEFT: Narrative */}
        <div className="min-w-0">

          <StoryStep title="Topic Structure">
            <p>
              BERTopic groups semantically similar Wikipedia
              articles into topic clusters.
            </p>

            <p>
              BERTopic generated 97 topics, plus a large
              Uncategorized group for articles it could not
              determine an appropriate topic.
            </p>

            <p className="text-sm text-slate-400">
              Each point represents an individual Wikipedia article.
            </p>
          </StoryStep>

          <StoryStep title="Readability Patterns">
            <p>
              The most readable topic overall was "Roads & Transportation" (83 articles total). 
            </p>
            <p>
              The least readable topic overall was "Lists of Deaths" (29 articles total).
            </p>
          </StoryStep>

          <StoryStep title="Popularity Patterns">
            <p>
              The most popular topic overall was "Comic Books" (72 articles total). 
            </p>
            <p>
              The least popular topic overall was "European Municipal Geography" (74 articles total).
            </p>
            <p>
              The most readable topics did not overlap with
              the topics receiving the highest readership,
              suggesting that topic popularity and readability
              capture different characteristics of the corpus.
            </p>
          </StoryStep>

        </div>

        {/* CENTRE: Sticky UMAP */}
        <div className="min-w-0 relative self-stretch">

          <div
            className="
              lg:sticky lg:top-[5vh]
              h-[85vh] min-h-[600px] max-h-[900px]
              overflow-hidden
              bg-[#1e293b] rounded-2xl shadow-lg
              border border-slate-200
              p-3 lg:p-5
            "
          >

            <div className="flex justify-between items-center px-3 py-2">

              <div>
                <h3 className="font-semibold text-slate-100">
                  UMAP Projection
                </h3>

                <p className="text-xs text-slate-400">
                  {viewMode === "topic"
                    ? "Topic clusters"
                    : viewMode === "readability"
                    ? "Readability distribution"

                    : "Article popularity"}
                </p>
              </div>

              <span className="text-xs bg-slate-700 text-violet-300 px-3 py-1 rounded-full">
                {viewMode}
              </span>

            </div>

            <div className="w-full h-[calc(100%-55px)] min-w-0">

              <BertopicPlot
                articles={filteredArticles}
                viewMode={viewMode}
                onPointClick={setSelectedArticle}
                readabilityRange={readabilityRange}
                popularityRange={popularityRange}
              />

            </div>

          </div>

        </div>

        {/* RIGHT: Controls and article details */}
        <aside
          className="
            min-w-0
            2xl:sticky 2xl:top-[5vh]
            2xl:max-h-[90vh]
            2xl:overflow-y-auto
            space-y-5
            pb-10
          "
        >

          <div className="bg-[#1e293b] rounded-xl border border-slate-200 shadow-sm p-5">

            <BertopicControls
              viewMode={viewMode}
              setViewMode={setViewMode}
              search={search}
              setSearch={setSearch}
              hideOutliers={hideOutliers}
              setHideOutliers={setHideOutliers}
              topTopics={topTopics}
              setTopTopics={setTopTopics}
              availableTopics={availableTopics}
              readabilityPosition={readabilityPosition}
              setReadabilityPosition={setReadabilityPosition}
              minScore={minScore}
              maxScore={maxScore}
              filteredCount={filteredArticles.length}
              totalCount={articles.length}
            />

          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-200 shadow-sm overflow-hidden">

            <ArticleDrawer article={selectedArticle} />

          </div>

        </aside>

      </div>
    </section>
  );
}
