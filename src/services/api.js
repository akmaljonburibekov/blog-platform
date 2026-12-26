
const API_URL = "https://realworld.habsida.net/api";

export async function getArticles(limit = 10, offset = 0) {
  const response = await fetch(`${API_URL}/articles?limit=${limit}&offset=${offset}`);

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

// Foydalanuvchining maqolalarini olish
export async function getUserArticles(username) {
  const response = await fetch(
    `${API_URL}/articles?author=${encodeURIComponent(username)}&limit=10&offset=0`
  );

  if (!response.ok) {
    throw new Error("Foydalanuvchi maqolalarini yuklashda xatolik");
  }

  return response.json();
}



// Umumiy Authentication so'rovlari uchun yordamchi funksiya
async function authRequest(endpoint, method = "GET", body = null, token = null) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Token ${token}` }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });

  const data = await response.json();

  // Server xatolarini yo'qotmasdan qaytaramiz
  if (!response.ok) {
    const error = new Error("Serverda xatolik yuz berdi");
    error.status = response.status;
    error.errors = data.errors || {};
    throw error;
  }

  return data;
}

// 1. Ro'yxatdan o'tish
export async function registerUser(userData) {
  return authRequest("/users", "POST", {
    user: userData,
  });
}

// 2. Login qilish
export async function loginUser(userData) {
  return authRequest("/users/login", "POST", {
    user: userData,
  });
}

// 3. Hozirgi foydalanuvchini olish
export async function getCurrentUser(token) {
  return authRequest("/user", "GET", null, token);
}

// 4. Profil ma'lumotlarini yangilash
export async function updateUser(userData, token) {
  return authRequest("/user", "PUT", {
    user: userData,
  }, token);
}

// Yangi maqola yaratish
export async function createArticle(articleData, token) {
  return authRequest(
    "/articles",
    "POST",
    { article: articleData },
    token
  );
}
