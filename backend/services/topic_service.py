import pandas as pd


class TopicService:

    @staticmethod
    def topic_list(topics_df):

        return sorted(
            topics_df["Topic"]
            .dropna()
            .astype(str)
            .tolist()
        )


    @staticmethod
    def get_top_topics(
        topics_df,
        n=20
    ):

        return (
            topics_df
            .sort_values(
                "Article Count",
                ascending=False
            )
            .head(n)
        )