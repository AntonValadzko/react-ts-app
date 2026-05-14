export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  poster: string;
};

export const GENRES = ["All", "Documentary", "Comedy", "Horror", "Crime"];

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: "Pulp Fiction",
    year: 1994,
    genre: "Crime",
    rating: 8.9,
    poster: "https://picsum.photos/seed/pulpfiction/300/450",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    poster: "https://picsum.photos/seed/darkknight/300/450",
  },
  {
    id: 3,
    title: "Inception",
    year: 2010,
    genre: "Action",
    rating: 8.8,
    poster: "https://picsum.photos/seed/inception/300/450",
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    rating: 9.3,
    poster: "https://picsum.photos/seed/shawshank/300/450",
  },
  {
    id: 5,
    title: "Kill Bill Vol. 1",
    year: 2003,
    genre: "Action",
    rating: 8.1,
    poster: "https://picsum.photos/seed/killbill/300/450",
  },
  {
    id: 6,
    title: "Reservoir Dogs",
    year: 1992,
    genre: "Crime",
    rating: 8.3,
    poster: "https://picsum.photos/seed/reservoir/300/450",
  },
  {
    id: 7,
    title: "Avengers: Infinity War",
    year: 2018,
    genre: "Action",
    rating: 8.4,
    poster: "https://picsum.photos/seed/avengers/300/450",
  },
  {
    id: 8,
    title: "The Silence of the Lambs",
    year: 1991,
    genre: "Horror",
    rating: 8.6,
    poster: "https://picsum.photos/seed/lambs/300/450",
  },
  {
    id: 9,
    title: "Goodfellas",
    year: 1990,
    genre: "Crime",
    rating: 8.7,
    poster: "https://picsum.photos/seed/goodfellas/300/450",
  },
  {
    id: 10,
    title: "Get Out",
    year: 2017,
    genre: "Horror",
    rating: 7.7,
    poster: "https://picsum.photos/seed/getout/300/450",
  },
  {
    id: 11,
    title: "The Truman Show",
    year: 1998,
    genre: "Drama",
    rating: 8.2,
    poster: "https://picsum.photos/seed/truman/300/450",
  },
  {
    id: 12,
    title: "Some Like It Hot",
    year: 1959,
    genre: "Comedy",
    rating: 8.2,
    poster: "https://picsum.photos/seed/somehot/300/450",
  },
];
