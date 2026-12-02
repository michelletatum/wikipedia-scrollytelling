import axios from "axios";

const API =
  "http://127.0.0.1:5000/api";

export async function getUMAP() {
  const result =
    await axios.get(
      `${API}/umap`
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