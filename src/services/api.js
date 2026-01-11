// MOCK DATA SERVICE
// Using this to bypass API Key requirements for testing

const MOCK_MOVIES = [
    {
        imdbID: 'tt0372784',
        Title: 'Batman Begins',
        Year: '2005',
        Poster: 'https://m.media-amazon.com/images/M/MV5BOTY4YjI2N2MtYmFlMC00ZjcyLTg3YjEtMDQyM2ZjYzQ5YWFkXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'After training with his mentor, Batman begins his fight to free crime-ridden Gotham City from corruption.',
        imdbRating: '8.2',
        Genre: 'Action, Crime, Drama',
        Director: 'Christopher Nolan',
        Actors: 'Christian Bale, Michael Caine, Liam Neeson',
        Runtime: '140 min',
        Released: '15 Jun 2005'
    },
    {
        imdbID: 'tt0468569',
        Title: 'The Dark Knight',
        Year: '2008',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODA0OF5BMl5BanBnXkFtZTcwODg4NzAwMw@@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        imdbRating: '9.0',
        Genre: 'Action, Crime, Drama',
        Director: 'Christopher Nolan',
        Actors: 'Christian Bale, Heath Ledger, Aaron Eckhart',
        Runtime: '152 min',
        Released: '18 Jul 2008'
    },
    {
        imdbID: 'tt1345836',
        Title: 'The Dark Knight Rises',
        Year: '2012',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'Eight years after the Joker\'s reign of anarchy, Batman, with the help of the enigmatic Catwoman, is forced from his exile to save his city.',
        imdbRating: '8.4',
        Genre: 'Action, Thriller',
        Director: 'Christopher Nolan',
        Actors: 'Christian Bale, Tom Hardy, Anne Hathaway',
        Runtime: '164 min',
        Released: '20 Jul 2012'
    },
    {
        imdbID: 'tt1375666',
        Title: 'Inception',
        Year: '2010',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        imdbRating: '8.8',
        Genre: 'Action, Adventure, Sci-Fi',
        Director: 'Christopher Nolan',
        Actors: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
        Runtime: '148 min',
        Released: '16 Jul 2010'
    },
    {
        imdbID: 'tt0133093',
        Title: 'The Matrix',
        Year: '1999',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.',
        imdbRating: '8.7',
        Genre: 'Action, Sci-Fi',
        Director: 'Lana Wachowski, Lilly Wachowski',
        Actors: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
        Runtime: '136 min',
        Released: '31 Mar 1999'
    },
    {
        imdbID: 'tt0068646',
        Title: 'The Godfather',
        Year: '1972',
        Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
        imdbRating: '9.2',
        Genre: 'Crime, Drama',
        Director: 'Francis Ford Coppola',
        Actors: 'Marlon Brando, Al Pacino, James Caan',
        Runtime: '175 min',
        Released: '24 Mar 1972'
    },
    {
        imdbID: 'tt1517451',
        Title: 'Midnight in Paris',
        Year: '2011',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMTM4NjY1MDQwMl5BMl5BanBnXkFtZTcwNTI3Njg3NA@@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'While on a trip to Paris with his fiance\'s family, a nostalgic screenwriter finds himself mysteriously going back to the 1920s everyday at midnight.',
        imdbRating: '7.7',
        Genre: 'Comedy, Fantasy, Romance',
        Director: 'Woody Allen',
        Actors: 'Owen Wilson, Rachel McAdams, Kathy Bates',
        Runtime: '94 min',
        Released: '20 May 2011'
    },
    {
        imdbID: 'tt0111161',
        Title: 'The Shawshank Redemption',
        Year: '1994',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        imdbRating: '9.3',
        Genre: 'Drama',
        Director: 'Frank Darabont',
        Actors: 'Tim Robbins, Morgan Freeman, Bob Gunton',
        Runtime: '142 min',
        Released: '14 Oct 1994'
    },
    {
        imdbID: 'tt0076759',
        Title: 'Star Wars: Episode IV - A New Hope',
        Year: '1977',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNzVlY2MwMjktM2E4OS00Y2Y3LWE3ZjctYzhkZGM3YzA1ZWM2XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire\'s world-destroying battle station, while also attempting to rescue Princess Leia from the mysterious Darth Vader.',
        imdbRating: '8.6',
        Genre: 'Action, Adventure, Fantasy',
        Director: 'George Lucas',
        Actors: 'Mark Hamill, Harrison Ford, Carrie Fisher',
        Runtime: '121 min',
        Released: '25 May 1977'
    },
    {
        imdbID: 'tt0816692',
        Title: 'Interstellar',
        Year: '2014',
        Poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        imdbRating: '8.6',
        Genre: 'Adventure, Drama, Sci-Fi',
        Director: 'Christopher Nolan',
        Actors: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
        Runtime: '169 min',
        Released: '07 Nov 2014'
    },
    {
        imdbID: 'tt0110912',
        Title: 'Pulp Fiction',
        Year: '1994',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
        imdbRating: '8.9',
        Genre: 'Crime, Drama',
        Director: 'Quentin Tarantino',
        Actors: 'John Travolta, Uma Thurman, Samuel L. Jackson',
        Runtime: '154 min',
        Released: '14 Oct 1994'
    },
    {
        imdbID: 'tt0120737',
        Title: 'The Lord of the Rings: The Fellowship of the Ring',
        Year: '2001',
        Poster: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
        imdbRating: '8.8',
        Genre: 'Action, Adventure, Drama',
        Director: 'Peter Jackson',
        Actors: 'Elijah Wood, Ian McKellen, Orlando Bloom',
        Runtime: '178 min',
        Released: '19 Dec 2001'
    },
    {
        imdbID: 'tt0137523',
        Title: 'Fight Club',
        Year: '1999',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into much more.',
        imdbRating: '8.8',
        Genre: 'Drama',
        Director: 'David Fincher',
        Actors: 'Brad Pitt, Edward Norton, Meat Loaf',
        Runtime: '139 min',
        Released: '15 Oct 1999'
    },
    {
        imdbID: 'tt0109830',
        Title: 'Forrest Gump',
        Year: '1994',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
        imdbRating: '8.8',
        Genre: 'Drama, Romance',
        Director: 'Robert Zemeckis',
        Actors: 'Tom Hanks, Robin Wright, Gary Sinise',
        Runtime: '142 min',
        Released: '06 Jul 1994'
    },
    {
        imdbID: 'tt0172495',
        Title: 'Gladiator',
        Year: '2000',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
        Type: 'movie',
        Plot: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
        imdbRating: '8.5',
        Genre: 'Action, Adventure, Drama',
        Director: 'Ridley Scott',
        Actors: 'Russell Crowe, Joaquin Phoenix, Connie Nielsen',
        Runtime: '155 min',
        Released: '05 May 2000'
    },

];

export const searchMovies = async (query, page = 1) => {
    console.log(`[MockAPI] Searching for "${query}"...`);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!query) return { Search: MOCK_MOVIES, totalResults: MOCK_MOVIES.length.toString(), Response: "True" }; // Return all if empty query for "Welcome" feel

    const lowerQuery = query.toLowerCase();
    const results = MOCK_MOVIES.filter(movie =>
        movie.Title.toLowerCase().includes(lowerQuery) || movie.Genre.toLowerCase().includes(lowerQuery)
    );

    return {
        Search: results,
        totalResults: results.length.toString(),
        Response: "True"
    };
};

export const getMovieDetails = async (id) => {
    console.log(`[MockAPI] Fetching details for "${id}"...`);
    await new Promise(resolve => setTimeout(resolve, 500));
    const movie = MOCK_MOVIES.find(m => m.imdbID === id);
    return movie || null;
};
