import Plot
from "react-plotly.js";

export default function
BertopicPlot({
  articles,
  viewMode
}: any) {

  const colors =
    articles.map(
      (a: any) => {

        if (
          viewMode ===
          "readability"
        )
          return (
            a.overall_score
          );

        if (
          viewMode ===
          "popularity"
        )
          return (
            a.age_adjusted_popularity
          );

        return (
          a.bertopic_id
        );
      }
    );

  return (

    <Plot

      data={[

        {

          x:
            articles.map(
              (a:any) =>
                a.umap_x
            ),

          y:
            articles.map(
              (a:any) =>
                a.umap_y
            ),

          mode:
            "markers",

          type:
            "scattergl",

          marker: {

            size: 6,

            color:
              colors,

            colorscale:
              "Viridis"

          },

          text:
            articles.map(
              (a:any)=>
`
${a.title}

Topic:
${a.bertopic_label}

Views:
${a.total_views_2015_2025}

Flesch:
${a.flesch_score}

SMOG:
${a.smog_score}

Lexical:
${a.lexical_diversity}

Persons:
${a.num_persons}

Organizations:
${a.num_organizations}

Locations:
${a.num_locations}

Events:
${a.num_events}
`
            ),

          hoverinfo:
            "text"

        }

      ]}

      layout={{

        height: 850,

        hovermode:
          "closest",

        dragmode:
          "pan"

      }}

      style={{
        width: "100%"
      }}

    />

  );
}