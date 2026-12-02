from flask import (
    Blueprint,
    jsonify,
    request
)

from backend.services.data_loader import (
    data_store
)

from backend.services.topic_service import (
    TopicService
)

topics_bp = Blueprint(
    "topics",
    __name__
)

@topics_bp.route(
    "/topics"
)
def get_topics():

    return jsonify(
        data_store
        .topics
        .fillna("")
        .to_dict(
            orient="records"
        )
    )
    
@topics_bp.route(
    "/topics/top"
)
def top_topics():

    n = request.args.get(
        "n",
        default=20,
        type=int
    )

    result = (
        TopicService
        .get_top_topics(
            data_store.topics,
            n
        )
    )

    return jsonify(
        result
        .fillna("")
        .to_dict(
            orient="records"
        )
    )
    
@topics_bp.route(
    "/topics/list"
)
def topic_list():

    topics = (
        TopicService
        .topic_list(
            data_store.topics
        )
    )

    return jsonify(
        topics
    )
    
@topics_bp.route(
    "/topics/top20"
)
def top20_topics():

    result = (
        data_store.topics
        .sort_values(
            "Article Count",
            ascending=False
        )
        .head(20)
    )

    return jsonify(
        result.to_dict(
            orient="records"
        )
    )
    
@topics_bp.route(
    "/topics/search"
)
def search_topics():

    query = request.args.get(
        "q",
        ""
    )

    df = (
        data_store
        .topics
        .copy()
    )

    topic_col = (
        df.columns[0]
    )

    results = df[
        df[
            topic_col
        ]
        .astype(str)
        .str.contains(
            query,
            case=False,
            na=False
        )
    ]

    return jsonify(
        results.to_dict(
            orient="records"
        )
    )