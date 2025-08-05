import React, { useEffect, useState } from "react";
import MemeCard from "../components/MemeCard";
import { getAllMemes } from "../api/meme";

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getAllMemes().then((memes) => setData(memes.data.memes));
  }, []);

  return (
    <div className="row">
      {data.map((ele, index) => (
        <MemeCard key={index + 1} img={ele.url} title={ele.name} />
      ))}
    </div>
  );
};

export default Home;
