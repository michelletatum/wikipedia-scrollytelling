import pandas as pd
import numpy as np

from config import (
    ARTICLES_FILE,
    TOPICS_FILE,
    EMBEDDINGS_FILE
)


class DataStore:

    def __init__(self):

        self.articles = None
        self.topics = None

        self.load()

    def load(self):

        print("Loading articles...")
        
        self.articles = pd.read_parquet(
            ARTICLES_FILE
        )
        

        self.articles.columns = (
            self.articles.columns
            .str.strip()
        )
        print(self.articles.columns.tolist())

        print(
            f"Loaded "
            f"{len(self.articles):,} articles"
        )

        print("Loading topics...")

        self.topics = pd.read_csv(
            TOPICS_FILE
        )

        self.topics.columns = (
            self.topics.columns
            .str.strip()
        )

        # print(self.topics.columns.tolist())
        print(
            f"Loaded "
            f"{len(self.topics):,} topics"
        )
        
        self.embeddings = np.load(
            EMBEDDINGS_FILE
        )

        print(
            f"Loaded embeddings:"
            f" {self.embeddings.shape}"
        )
        
        
    def reload(self):

        self.load()


data_store = DataStore()
# print(data_store.topics.columns.tolist())