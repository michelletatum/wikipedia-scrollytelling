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

export default function
BertopicSection() {

  const [
    articles,
    setArticles
  ] = useState([]);

  const [
    viewMode,
    setViewMode
  ] =
  useState("topic");

  useEffect(() => {

    getUMAP()
      .then(
        setArticles
      );

  }, []);

  return (

    <section
      className="
      min-h-screen
      p-12"
    >

      <h2
        className="
        text-4xl
        mb-6"
      >

        BERTopic Explorer

      </h2>

      <div
        className="
        flex
        gap-4
        mb-6"
      >

        <button
          onClick={() =>
            setViewMode(
              "topic"
            )
          }
        >
          Topic
        </button>

        <button
          onClick={() =>
            setViewMode(
              "readability"
            )
          }
        >
          Readability
        </button>

        <button
          onClick={() =>
            setViewMode(
              "popularity"
            )
          }
        >
          Popularity
        </button>

      </div>

      <BertopicPlot
        articles={
          articles
        }
        viewMode={
          viewMode
        }
      />

    </section>

  );
}