from pathlib import Path

BASE_DIR = Path(__file__).parent

ARTICLES_FILE = (
    BASE_DIR /
    "data" /
    "wikipedia_final_dataset_umap.parquet"
)

TOPICS_FILE = (
    BASE_DIR /
    "data" /
    "topic_summary.csv"
)

EMBEDDINGS_FILE = (
    BASE_DIR /
     "data" /
    "wiki_embeddings.npy"
)