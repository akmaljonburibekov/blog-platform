
const API_URL = "https://realworld.habsida.net/api";

export async function getArticles(limit = 10, offset = 0) {
  const response = await fetch(`${API_URL}/articles?limit=${limit}&offset=${offset}`,);

  if (!response.ok) {
    throw new Error("Maqolalarni yuklashda xatolik yuz berdi");
  }

  const data = await response.json();

  return data;
}

export async function getArticle(slug) {
  const response = await fetch(`${API_URL}/articles/${slug}`);

  if (!response.ok) {
    throw new Error("Maqolani yuklashda xatolik yuz berdi");
  }

  const data = await response.json();

  return data;
}

// Barcha maqolalarni yuklash
export async function getAllArticles() {
  const limit = 100;
  let offset = 0;
  let allArticles = [];
  let totalCount = 0;

  do {
    const data = await getArticles(limit, offset);

    allArticles = [...allArticles, ...data.articles];
    totalCount = data.articlesCount;
    offset += limit;
  } while (offset < totalCount);

  return allArticles;
}