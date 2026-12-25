import HomePage from "./pages/HomePage";
import ArticlesPage from "./pages/ArticlesPage";
import ArticlePage from "./pages/ArticlePage";
import { Route, Routes } from 'react-router-dom'
import Navbar from "./components/Navbar";
import FavoritesPage from "./pages/FavoritesPage";
import { useEffect, useState } from "react";

function App() {

  // localStorage'dan Favorites ro'yxatini yuklaymiz
const [favorites, setFavorites] = useState(() => {
  const savedFavorites = localStorage.getItem("favorites");
  return savedFavorites ? JSON.parse(savedFavorites) : [];
});

// Favorites o'zgarganda localStorage'ga saqlaymiz
useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);

  return (
    <>
      <Navbar favorites={favorites} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles" element={ <ArticlesPage favorites={favorites} setFavorites={setFavorites} />}/>
        <Route path="/articles/:slug" element={ <ArticlePage favorites={favorites} setFavorites={setFavorites}/>}/>
        <Route path="/favorites" element={ <FavoritesPage favorites={favorites} setFavorites={setFavorites} />}/>
      </Routes>
    </>
  )
}

export default App
