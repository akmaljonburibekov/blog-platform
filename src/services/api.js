const API_URL = "https://realworld.habsida.net/api";

export async function getArticles(limit = 10, offset = 0, token = null) {
  const response = await fetch(
    `${API_URL}/articles?limit=${limit}&offset=${offset}`,
    {
      headers: {
        ...(token && { Authorization: `Token ${token}` }),
      },
    }
  );

  if (!response.ok) {
    throw new Error("Maqolalarni yuklashda xatolik yuz berdi");
  }

  const data = await response.json();

  return data;
}

// Bitta maqolani olish
export async function getArticle(slug) {
  const response = await fetch(`${API_URL}/articles/${slug}`);

  if (!response.ok) {
    throw new Error("Maqolani yuklashda xatolik yuz berdi");
  }

  return response.json();
}

// Foydalanuvchining maqolalarini olish
export async function getUserArticles(username) {
  const response = await fetch(
    `${API_URL}/articles?author=${encodeURIComponent(
      username
    )}&limit=10&offset=0`
  );

  if (!response.ok) {
    throw new Error("Foydalanuvchi maqolalarini yuklashda xatolik");
  }

  return response.json();
}

// Umumiy Authentication so'rovlari uchun yordamchi funksiya
async function authRequest(
  endpoint,
  method = "GET",
  body = null,
  token = null
) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Token ${token}` }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });

  let data = null;
  const responseText = await response.text();

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = { message: responseText };
    }
  }

  // Server xatolarini yo'qotmasdan qaytaramiz
  if (!response.ok) {
    const error = new Error("Serverda xatolik yuz berdi");
    error.status = response.status;
    error.errors = data?.errors || {};
    error.message = data?.message || `Server xatosi: ${response.status}`;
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
  return authRequest(
    "/user",
    "PUT",
    {
      user: userData,
    },
    token
  );
}

// Yangi maqola yaratish
export async function createArticle(articleData, token) {
  return authRequest("/articles", "POST", { article: articleData }, token);
}

// Maqolani tahrirlash
export async function updateArticle(slug, articleData, token) {
  return authRequest(
    `/articles/${slug}`,
    "PUT",
    { article: articleData },
    token
  );
}

// Maqolani o'chirish
export async function deleteArticle(slug, token) {
  return authRequest(`/articles/${slug}`, "DELETE", null, token);
}


// Maqolaga Like bosish
export async function favoriteArticle(slug, token) {
  return authRequest(
    `/articles/${slug}/favorite`,
    "POST",
    null,
    token
  );
}

// Maqoladan Like ni olib tashlash
export async function unfavoriteArticle(slug, token) {
  return authRequest(
    `/articles/${slug}/favorite`,
    "DELETE",
    null,
    token
  );
}