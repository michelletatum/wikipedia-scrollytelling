import Plot from "react-plotly.js";
import type { Article } from "../../types/Article";

interface Props {
  articles: Article[];
  viewMode: string;
  onPointClick: (article: Article) => void;
  readabilityRange: { min: number; max: number };
  popularityRange: { min: number; max: number };
}

export default function BertopicPlot({
  articles,
  viewMode,
  onPointClick,
  readabilityRange,
  popularityRange,
}: Props) {

  // Distinct topic colours
  const topicIds = Array.from(
    new Set(articles.map((a) => a.bertopic_id))
  ).filter((id) => Number.isFinite(id))
    .sort((a, b) => a - b);

  const topicNames = new Map(
  articles.map((a) => [
    a.bertopic_id,
    a.bertopic_label || `Topic ${a.bertopic_id}`,
  ])
);

  // Assign a stable colour position to each topic
  const topicIndex = new Map(
    topicIds.map((id, index) => [id, index])
  );

  
  // Generate distinct colours using the golden angle
const topicPalette = topicIds.map((_, index) => {
  const hue = Math.round((index * 137.508) % 360);
  return `hsl(${hue}, 85%, 35%)`;
});

  // Create discrete colour bands for Plotly
  const topicColorScale: [number, string][] = [];

  topicPalette.forEach((color, index) => {
    const start = index / topicPalette.length;
    const end = (index + 1) / topicPalette.length;

    topicColorScale.push([start, color]);
    topicColorScale.push([end, color]);
  });

  // Select colours according to the current view
  const colors = articles.map((article) => {
    if (viewMode === "readability") {
      return article.overall_score;
    }

    if (viewMode === "popularity") {
      return article.age_adjusted_popularity;
    }

    return topicIndex.get(article.bertopic_id) ?? 0;
  });

  // Select colour scales
  const colorScale =
    viewMode === "topic"
      ? topicColorScale
      : viewMode === "readability"
      // ? [
      //     [0, "#313695"],
      //     [0.25, "#4b9bcc"],
      //     [0.5, "#f7f755"],
      //     [0.75, "#fdae61"],
      //     [1, "#a50026"],
      //   ] as [number, string][]

      ? [
        [0, "#67001F"],
        [0.167, "#A50026"],
        [0.333, "#C43C39"],
        [0.5, "#B35806"],
        [0.667, "#8C6D00"],
        [0.833, "#397D32"],
        [1, "#00441B"],
      ] as [number, string][]

      : [
          [0, "#f7fbff"],
          [0.25, "#7ab5ec"],
          [0.5, "#1f8bca"],
          [0.75, "#042b4d"],
          [1, "#001431"],
        ] as [number, string][];

      // const getRange = (values: (number | null | undefined)[]) => {
      //   const valid = values.filter(
      //     (v): v is number =>
      //       typeof v === "number" && Number.isFinite(v)
      //   );

      //   return {
      //     min: valid.length ? Math.min(...valid) : 0,
      //     max: valid.length ? Math.max(...valid) : 1,
      //   };
      // };

      // const readabilityRange = getRange(
      //   articles.map(a => a.overall_score)
      // );

      // const popularityRange = getRange(
      //   articles.map(a => a.age_adjusted_popularity)
      // );


  return (
    <Plot
      data={
  viewMode === "topic"
    ? topicIds.map((topicId, index) => {
        const topicArticles = articles.filter(
          (a) => a.bertopic_id === topicId
        );

        return {
          x: topicArticles.map((a) => a.umap_x),
          y: topicArticles.map((a) => a.umap_y),

          type: "scattergl" as const,
          mode: "markers" as const,

          name: topicNames.get(topicId),

         marker: {
          size: 7,
          color: topicPalette[index],
          opacity: 0.95,
          line: {
            width: 0.5,
            color: "#ffffff",
          },
        },

          customdata: topicArticles.map((a) => [
            a.title,
            a.bertopic_label,
            a.total_views_2015_2025,
            a.flesch_score,
            a.smog_score,
            a.lexical_diversity,
            a.num_persons,
            a.num_organizations,
            a.num_locations,
            a.num_events,
            articles.indexOf(a),
          ]),

          hovertemplate:
            "<b>%{customdata[0]}</b><br>" +
            "%{customdata[1]}" +
            "<br><br>" +
            "<b>POPULARITY</b><br>" +
            "Views: %{customdata[2]:,.0f}<br>" +
            "<br>" +
            "<b>READABILITY</b><br>" +
            "Flesch: %{customdata[3]:.2f}<br>" +
            "SMOG: %{customdata[4]:.2f}<br>" +
            "Lexical diversity: %{customdata[5]:.3f}<br>" +
            "<br>" +
            "<b>NAMED ENTITIES</b><br>" +
            "Persons: %{customdata[6]}<br>" +
            "Organizations: %{customdata[7]}<br>" +
            "Locations: %{customdata[8]}<br>" +
            "Events: %{customdata[9]}" +
            "<extra></extra>",
        };
      })
    : [
        {
          x: articles.map((a) => a.umap_x),
          y: articles.map((a) => a.umap_y),

          type: "scattergl" as const,
          mode: "markers" as const,

           marker: {
  size: 7,
  color: colors,
  colorscale: colorScale,

  cmin:
    viewMode === "readability"
      ? readabilityRange.min
      : popularityRange.min,

  cmax:
    viewMode === "readability"
      ? readabilityRange.max
      : popularityRange.max,

  autocolorscale: false,
  reversescale: false,

  opacity: 0.8,
  showscale: true,

  colorbar: {
    title: {
      text:
        viewMode === "readability"
          ? "Readability"
          : "Popularity",
    },
  },
},
          // marker: {
          //   size: 7,
          //   color: colors,
          //   colorscale: colorScale,
          //   opacity: 0.8,
          //   showscale: true,
          //   colorbar: {
          //     title: {
          //       text:
          //         viewMode === "readability"
          //           ? "Readability"
          //           : "Popularity",
          //     },
          //   },
          // },

          customdata: articles.map((a) => [
            a.title,
            a.bertopic_label,
            a.total_views_2015_2025,
            a.flesch_score,
            a.smog_score,
            a.lexical_diversity,
            a.num_persons,
            a.num_organizations,
            a.num_locations,
            a.num_events,
          ]),

          hovertemplate:
            "<b>%{customdata[0]}</b><br>" +
            "%{customdata[1]}" +
            "<br><br>" +
            "<b>POPULARITY</b><br>" +
            "Views: %{customdata[2]:,.0f}<br>" +
            "<br>" +
            "<b>READABILITY</b><br>" +
            "Flesch: %{customdata[3]:.2f}<br>" +
            "SMOG: %{customdata[4]:.2f}<br>" +
            "Lexical diversity: %{customdata[5]:.3f}<br>" +
            "<br>" +
            "<b>NAMED ENTITIES</b><br>" +
            "Persons: %{customdata[6]}<br>" +
            "Organizations: %{customdata[7]}<br>" +
            "Locations: %{customdata[8]}<br>" +
            "Events: %{customdata[9]}" +
            "<extra></extra>",
        },
      ]
}

      
layout={{
  title: "BERTopic UMAP",
  autosize: true,
  hovermode: "closest",
  dragmode: "pan",
  showlegend:false,
  paper_bgcolor: "#F1F5F9",
  plot_bgcolor: "#F1F5F9",

  font: {
    color: "#f8fafc",
    family: "Arial, sans-serif",
  },

  margin: {
  l: 50,
  r: 50,
  t: 65,
  b: 50,
},


  hoverlabel: {
  bgcolor: "#3b76d4",
  bordercolor: "#475569",
  font: {
    family: "Arial, sans-serif",
    size: 13,
    color: "#f8fafc",
  },
  align: "left",
},
}}

      config={{
        responsive: true,
        displayModeBar: true,
      }}

      style={{
        width: "100%",
        height: "100%",
      }}

  onClick={(event: any) => {
    const point = event.points?.[0];

    if (!point) return;

    if (viewMode === "topic") {
      const index = point.customdata[10];

      if (articles[index]) {
        onPointClick(articles[index]);
      }
    } else {
      const index = point.pointIndex;

      if (articles[index]) {
        onPointClick(articles[index]);
      }
    }
  }}
    />
  );
}
