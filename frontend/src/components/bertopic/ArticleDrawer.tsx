import type { Article } from "../../types/Article";

interface Props {
  article: Article | null;
}

export default function ArticleDrawer({ article }: Props) {

  if (!article) {
    return (
      <div className="p-5 text-white text-sm">
        <div className="text-lg font-semibold text-slate-800 mb-2">
          Article details
        </div>
        Select a point on the map to explore an article.
      </div>
    );
  }

  const metrics = [
    { label: "Views", value: article.total_views_2015_2025 },
    { label: "Flesch score", value: article.flesch_score },
    { label: "SMOG score", value: article.smog_score },
    { label: "Lexical diversity", value: article.lexical_diversity },
    { label: "Persons", value: article.num_persons },
    { label: "Organizations", value: article.num_organizations },
    { label: "Locations", value: article.num_locations },
    { label: "Events", value: article.num_events },
    { label: "Overall score", value: article.overall_score },
    // { label: "Age", value: article.article_age_days  },
  ];

  return (
    <div className="p-5 space-y-5">

      <div>
        <p className="text-xs uppercase tracking-wider text-white mb-2">
          Selected article
        </p>

        <h3 className="text-lg font-bold text-white leading-snug">
          {article.title}
        </h3>

        <p className="text-sm text-violet-400 mt-2">
          {article.bertopic_label}
        </p>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h4 className="font-semibold text-sm mb-3">
          Article metrics
        </h4>

        <div className="space-y-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex justify-between gap-3 text-sm"
            >
              <span className="text-white">
                {metric.label}
              </span>

              <span className="font-medium text-white text-right">
                {metric.value ?? "N/A"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <a
  href={
    article.article_url?.startsWith("http")
      ? article.article_url
      : `https://en.wikipedia.org/wiki/${encodeURIComponent(
          article.title.replace(/ /g, "_")
        )}`
  }
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "20px",
    
    padding: "20px",
    backgroundColor: "#673b79",
    color: "#cbd5e1",
    minHeight: "100%",

    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: 600,
    fontSize: "14px",
    transition: "background-color 0.2s ease",
  }}
>
  Read Wikipedia Article
</a>

    </div>
  );
}
