import HomePage from "./pages/HomePage";
import ArticlesPage from "./pages/ArticlesPage";
import ArticlePage from "./pages/ArticlePage";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import FavoritesPage from "./pages/FavoritesPage";
import { useEffect, useState } from "react";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import { getCurrentUser } from "./services/api";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateArticlePage from "./pages/CreateArticlePage";
import EditArticlePage from "./pages/EditArticlePage";

function App() {
  // localStorage'dan Favorites ro'yxatini yuklaymiz
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Login qilingan foydalanuvchini saqlaymiz
  const [user, setUser] = useState(null);

  const [authLoading, setAuthLoading] = useState(() =>
    Boolean(localStorage.getItem("token")),
  );

  // Favorites o'zgarganda localStorage'ga saqlaymiz
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      getCurrentUser(token)
        .then((response) => {
          setUser(response.user);
        })
        .catch((error) => {
          console.log("Userni yuklashda xatolik:", error);
          localStorage.removeItem("token");
          setUser(null);
        })
        .finally(() => {
          setAuthLoading(false);
        });
    }
  }, []);

  return (
    <>
      <Navbar favorites={favorites} user={user} setUser={setUser} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              favorites={favorites}
              setFavorites={setFavorites}
              user={user}
            />
          }
        />
        <Route
          path="/articles"
          element={
            <ArticlesPage
              favorites={favorites}
              setFavorites={setFavorites}
              user={user}
            />
          }
        />
        <Route
          path="/articles/:slug"
          element={
            <ArticlePage
              favorites={favorites}
              setFavorites={setFavorites}
              user={user}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage favorites={favorites} setFavorites={setFavorites} user={user} />
          }
        />
        <Route path="/sign-up" element={<SignUpPage setUser={setUser} />} />
        <Route path="/sign-in" element={<SignInPage setUser={setUser} />} />
        <Route
          path="/settings"
          element={
            <ProtectedRoute user={user} authLoading={authLoading}>
              <SettingsPage user={user} setUser={setUser} />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={<ProfilePage user={user} />} />
        <Route
          path="/new-article"
          element={
            <ProtectedRoute user={user} authLoading={authLoading}>
              <CreateArticlePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/articles/:slug/edit"
          element={
            <ProtectedRoute user={user} authLoading={authLoading}>
              <EditArticlePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
