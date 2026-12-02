import re
from flask import (
    Blueprint,
    jsonify,
    request
)

from backend.services.data_loader import (
    data_store
)

from backend.models.serializers import (
    ARTICLE_COLUMNS
)

articles_bp = Blueprint(
    "articles",
    __name__
)


@articles_bp.route(
    "/articles",
    methods=["GET"]
)
def get_articles():
    df = (
        data_store
        .articles[
            ARTICLE_COLUMNS
        ]
        .copy()
    )

    topic = request.args.get(
        "topic"
    )

    if topic:

        df = df[
            df["bertopic_label"]
            == topic
        ]

    return jsonify(
        df.fillna("")
          .to_dict(
            orient="records"
          )
    )
    
@articles_bp.route(
    "/umap",
    methods=["GET"]
)
def get_umap():
    hide_outliers = request.args.get(
            "hide_outliers",
            default="false"
        )
    
    topic = request.args.get(
        "topic"
    )

    top_n = request.args.get(
        "top_n",
        type=int
    )

    df = (
        data_store
        .articles
        .copy()
    )

    if topic:

        df = df[
            df["bertopic_label"]
            == topic
        ]
    if (
        hide_outliers.lower()
        == "true"
    ):

        df = df[
            df["bertopic_id"]
            != -1
        ]

    if top_n:

        counts = (
            df.groupby(
                "bertopic_label"
            )
            .size()
            .sort_values(
                ascending=False
            )
        )

        keep_topics = (
            counts
            .head(top_n)
            .index
        )

        df = df[
            df["bertopic_label"]
            .isin(
                keep_topics
            )
        ]

    fields = [
        "article_id",
        "title",

        "umap_x",
        "umap_y",

        "bertopic_id",
        "bertopic_label",

        "overall_score",
        "age_adjusted_popularity",

        "total_views_2015_2025",

        "flesch_score",
        "smog_score",
        "lexical_diversity",

        "num_persons",
        "num_organizations",
        "num_locations",
        "num_events",

        "article_url"
    ]
    
    if "article_url" in df.columns:

        df["article_url"] = (
            df["article_url"]
            .astype(str)
            .str.extract(
                r'href="([^"]+)"',
                expand=False
            )
        )
    
    
    
    
    
    return jsonify(
        df[fields]
        .fillna("")
        .to_dict(
            orient="records"
        )
    )
    
@articles_bp.route(
    "/article/<int:article_id>"
)
def get_article(article_id):

    matches = (
        data_store
        .articles[
            data_store
            .articles["article_id"]
            == article_id
        ]
    )

    if len(matches) == 0:

        return (
            jsonify(
                {
                    "error":
                    "article not found"
                }
            ),
            404
        )

    article = (
        matches
        .iloc[0]
        .copy()
    )

    if "article_url" in article:

        extracted = re.search(
            r'href="([^"]+)"',
            str(
                article["article_url"]
            )
        )

        if extracted:

            article[
                "article_url"
            ] = extracted.group(1)

    return jsonify(
        article
        .fillna("")
        .to_dict()
    )