const apiKey: string = "efaab5d46ed4c7928d32f3d582d10a93"
export const nowPlayingMovies: string = `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&page=1`
export const popularMovies: string = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=2`
export const upComingMovies: string = `https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}`
export const topRatedMovies: string = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`


export const searMovies = (keyword: string) => {
    return `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${keyword}`
}

export const movieDetails = (movieId: number) => {
    return `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`
}

export const movieCastDetails = (id: number) => {
    return `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apiKey}`
}

export const baseImagePath = (size: string, path?: string | null) => {
  if (!path) {
    return 'https://via.placeholder.com/300x450?text=No+Image';
  }

  const correctedPath = path.startsWith('/') ? path : `/${path}`;

  return `https://image.tmdb.org/t/p/${size}${correctedPath}`;
};