import "./App.css";
import Card from "./components/card.jsx";

function App() {
  const movies = [
    {
      id: 1,
      title: "Interstellar",
      poster: "https://image.tmdb.org/t/p/w500/nCbkOyOMTEwlEV0LtCOvCnwEONA.jpg",
      genre: "Sci-Fi • Adventure",
      language: "English",
      year: "2014",
      rating: "8.6",
      duration: "2h 49m",
    },
    {
      id: 2,
      title: "Inception",
      poster: "https://image.tmdb.org/t/p/w500/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg",
      genre: "Sci-Fi • Thriller",
      language: "English",
      year: "2010",
      rating: "8.8",
      duration: "2h 28m",
    },
    {
      id: 3,
      title: "3 Idiots",
      poster: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
      genre: "Comedy • Drama",
      language: "Hindi",
      year: "2009",
      rating: "8.4",
      duration: "2h 50m",
    },
    {
      id: 4,
      title: "Avengers: Endgame",
      poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      genre: "Action • Sci-Fi",
      language: "English",
      year: "2019",
      rating: "8.4",
      duration: "3h 1m",
    },
    {
      id: 5,
      title: "Dangal",
      poster:
        "https://podbrown.weebly.com/uploads/1/2/5/0/125097166/674400168.jpg",
      genre: "Drama • Sport",
      language: "Hindi",
      year: "2016",
      rating: "8.3",
      duration: "2h 41m",
    },
    {
      id: 6,
      title: "Titanic",
      poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      genre: "Romance • Drama",
      language: "English",
      year: "1997",
      rating: "7.9",
      duration: "3h 14m",
    },
    {
      id: 7,
      title: "Zindagi Na Milegi Dobara",
      poster:
        "https://i.pinimg.com/736x/74/b4/98/74b4984c3300255e91e6b7c0a64c8a08.jpg",
      genre: "Adventure • Drama",
      language: "Hindi",
      year: "2011",
      rating: "8.2",
      duration: "2h 35m",
    },
    {
      id: 8,
      title: "The Dark Knight",
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      genre: "Action • Crime",
      language: "English",
      year: "2008",
      rating: "9.0",
      duration: "2h 32m",
    },
    {
      id: 9,
      title: "Pathaan",
      poster:
        "https://filmfare.wwmindia.com/content/2022/dec/pathaan21669878743.jpg",
      genre: "Action • Thriller",
      language: "Hindi",
      year: "2023",
      rating: "6.0",
      duration: "2h 26m",
    },
    {
      id: 10,
      title: "Avatar",
      poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      genre: "Sci-Fi • Fantasy",
      language: "English",
      year: "2009",
      rating: "7.9",
      duration: "2h 42m",
    },
    {
      id: 11,
      title: "Kabir Singh",
      poster:
        "https://tse1.mm.bing.net/th/id/OIP.Lzh_cxW4oFsiExWIQlfoxAHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
      genre: "Romance • Drama",
      language: "Hindi",
      year: "2019",
      rating: "7.1",
      duration: "2h 53m",
    },
    {
      id: 12,
      title: "Spider-Man: No Way Home",
      poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
      genre: "Action • Sci-Fi",
      language: "English",
      year: "2021",
      rating: "8.2",
      duration: "2h 28m",
    },
    {
      id: 13,
      title: "Pushpa",
      poster:
        "https://stat1.bollywoodhungama.in/wp-content/uploads/2021/07/Pushpa-4.jpg",
      genre: "Action • Drama",
      language: "Hindi",
      year: "2021",
      rating: "7.6",
      duration: "2h 59m",
    },
    {
      id: 14,
      title: "Joker",
      poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      genre: "Crime • Drama",
      language: "English",
      year: "2019",
      rating: "8.4",
      duration: "2h 2m",
    },
    {
      id: 15,
      title: "Bhool Bhulaiyaa 2",
      poster:
        "https://tse2.mm.bing.net/th/id/OIP.bFsPVTCfVSVZtaUGTx2YAwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      genre: "Comedy • Horror",
      language: "Hindi",
      year: "2022",
      rating: "6.5",
      duration: "2h 23m",
    },
  ];

  return (
    <>
      <div id="parent">
        {movies.map(function (elem) {
          return (
            <Card
              title={elem.title}
              poster={elem.poster}
              genre={elem.genre}
              language={elem.language}
              year={elem.year}
              rating={elem.rating}
              duration={elem.duration}
            />
          );
        })}
      </div>
    </>
  );
}

export default App;
