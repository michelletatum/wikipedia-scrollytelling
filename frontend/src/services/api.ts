import axios from "axios";

const API =
  "http://127.0.0.1:5000/api";

export async function getUMAP(
  params = {}
) {
  const result =
    await axios.get(
      `${API}/umap`,
      { params }
    );

  return result.data;
}

export async function getTopics() {

  const result =
    await axios.get(
      `${API}/topics`
    );

  return result.data;
}

export async function getArticle(
  articleId: number
) {

  const result =
    await axios.get(
      `${API}/article/${articleId}`
    );

  return result.data;
}
