import React from "react";
import { Container, Card, Hero } from "../components";
import { Query } from "appwrite";
import ErrorPage from "./Error";

function Home() {
  return (
    <Container>
      <div>
        <Hero />
      </div>
    </Container>
  );
}

export default Home;
