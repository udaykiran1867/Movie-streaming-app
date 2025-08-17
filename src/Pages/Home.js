import React from 'react';
import Banner from '../Components/Banner';
import { Row } from '../Components/Row';
import '../css/home.css'
import '../css/theme.css'


export const Home = () => {
  return (
    <div className="home">
      <Banner/>
      <Row title="NETFLIX ORIGINALS" category="netflixOriginals"  />
      <Row title="Trending Now" category="trending" />
      <Row title="Top Rated" category="topRated" />
      <Row title="Action Movies" category="actionMovies" />
      <Row title="Comedy Movies" category="comedyMovies" />
      <Row title="Horror Movies" category="horrorMovies" />
      <Row title="Documentaries" category="documentaries" />
    </div>
  );
};