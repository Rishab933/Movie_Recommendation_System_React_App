import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  setError,
  setLoading,
  setMovies,
  setLoadingFalse,
} from "../redux/features/movieSlice";
import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import SkeletonCard from "./SkeletonCard";

const MovieList = ({ movie_type, title }) => {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.movies[movie_type]);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const key = import.meta.env.VITE_TMDB_KEY;
  //console.log("API KEY ", key)

  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [order, setOrder] = useState("asc");

  const filteredMovies = movies
    .filter((m) => parseFloat(m.rating) >= minRating)
    .sort((a, b) => {
      if (sortBy === "rating") {
        return order === "asc"
          ? parseFloat(a.rating) - parseFloat(b.rating)
          : parseFloat(b.rating) - parseFloat(a.rating);
      }
      if (sortBy === "date") {
        return order === "asc"
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date);
      }
      return 0;
    });

  const normaliseMovie = (rawMovie) => {
    return rawMovie.map((mov) => ({
      id: mov.id,
      title: mov.title,
      poster: `https://image.tmdb.org/t/p/w500${mov.poster_path}`,
      rating: mov.vote_average.toFixed(1),
      date: mov.release_date,
      description: mov.overview,
      genres: mov.genre_ids,
    }));
  };

  useEffect(() => {
    if (movies.length > 0) return;

    const getData = async () => {
      try {
        dispatch(setLoading());
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${movie_type}?api_key=${key}`,
        );
        const data = normaliseMovie(response.data.results);
        dispatch(setMovies({ movie_type, data }));
        dispatch(setLoadingFalse());
      } catch (err) {
        dispatch(setError(err.message || "Not Fetched!"));
      }
    };
    getData();
  }, [movie_type]);

  if (loading)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 p-10 justify-items-center">
        {Array(10)
          .fill(0)
          .map((_, i) => (
            <SkeletonCard key={i} />
          ))}
      </div>
    );

  if (error)
    return (
      <div className="text-white text-2xl p-10 mt-[20%] font-extrabold text-center font-montserrat">
        {error}
      </div>
    );

  return (
    <section className="font-montserrat">
      <div className="flex flex-col lg:flex-row items-center lg:justify-between p-5 gap-6">
        {/* Title Section */}
        <h2 className="text-center lg:text-left text-[#ffe400] text-2xl font-bold font-montserrat">
          {title}
        </h2>

        {/* Controls Container */}
        <div className="flex flex-col md:items-center lg:flex-row gap-6 w-full lg:w-auto">
          {/* Ratings Section - Scrollable on very small screens */}
          <div className="w-full md:w-auto flex justify-center">
            <ul className="flex gap-3 items-center overflow-x-auto no-scrollbar">
              {[8, 7, 6].map((star) => (
                <li
                  key={star}
                  onClick={() => setMinRating(minRating === star ? 0 : star)}
                  className={`cursor-pointer transition-all duration-200 border px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap
              ${
                minRating === star
                  ? "border-[#ffe400] bg-[#ffe400]/10 text-[#ffe400] shadow-[0_0_10px_rgba(255,228,0,0.2)]"
                  : "border-gray-600 text-gray-400 hover:border-gray-400 hover:text-white"
              }`}
                >
                  {star}+ Star
                </li>
              ))}
            </ul>
          </div>

          {/* Dropdowns Section */}
          <div className="flex gap-3 items-center w-full md:w-auto px-10">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 md:flex-none bg-gray-900 text-white border border-gray-700 outline-none rounded-lg px-3 py-2 cursor-pointer text-sm focus:border-[#ffe400] transition-colors"
            >
              <option value="default">Sort By</option>
              <option value="date">Date</option>
              <option value="rating">Rating</option>
            </select>

            <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="flex-1 md:flex-none bg-gray-900 text-white border border-gray-700 outline-none rounded-lg px-3 py-2 cursor-pointer text-sm focus:border-[#ffe400] transition-colors"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 p-10 justify-items-center">
        {filteredMovies.map((item) => (
          <MovieCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
