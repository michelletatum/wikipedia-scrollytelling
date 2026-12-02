import { useEffect }
from "react";

import { useState }
from "react";

import {
  getUMAP
}
from "../../services/api";

import BertopicPlot
from "../bertopic/BertopicPlot";

import BertopicControls
from "../bertopic/BertopicControls";

import ArticleDrawer
from "../bertopic/ArticleDrawer";

export default function
BertopicSection() {

  const [
    articles,
    setArticles
  ] =
  useState([]);

  const [
    selected,
    setSelected
  ] =
  useState(null);

  const [
    viewMode,
    setViewMode
  ] =
  useState(
    "topic"
  );

  const [
    search,
    setSearch
  ] =
  useState("");

  const [
    hideOutliers,
    setHideOutliers
  ] =
  useState(false);

  const [
    topTopics,
    setTopTopics
  ] =
  useState("all");

  useEffect(() => {

    const load =
      async () => {

        const params:any = {};

        if (
          hideOutliers
        ) {

          params
            .hide_outliers =
            true;
        }

        if (
          topTopics !==
          "all"
        ) {

          params.top_n =
            topTopics;
        }

        const result =
          await getUMAP(
            params
          );

        setArticles(
          result
        );
      };

    load();

  },[
    hideOutliers,
    topTopics
  ]);

  const filtered =
    articles.filter(
      (article:any)=>

        article
         .bertopic_label
         .toLowerCase()
         .includes(
           search
             .toLowerCase()
         )
    );

  return (

    <section
      style={{
        minHeight:
          "100vh",
        padding:
          "30px"
      }}
    >

      <h2>
        BERTopic Explorer
      </h2>

      <div
        style={{

          display:
            "flex",

          gridTemplateColumns:
            "250px 1fr 300px",

          gap:"20px"

        }}
      >

        <BertopicControls

          viewMode=
            {viewMode}

          setViewMode=
            {setViewMode}

          search=
            {search}

          setSearch=
            {setSearch}

          hideOutliers=
            {hideOutliers}

          setHideOutliers=
            {setHideOutliers}

          topTopics=
            {topTopics}

          setTopTopics=
            {setTopTopics}

        />

        <BertopicPlot

          articles=
            {filtered}

          viewMode=
            {viewMode}

          onPointClick=
            {setSelected}

        />

        <ArticleDrawer

          article=
            {selected}

        />

      </div>

    </section>

  );
}