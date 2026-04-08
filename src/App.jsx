import axios from "axios";
import React, { useEffect, useState } from "react";
import ImgCardUI from "./components/ImgCardUI";

const App = () => {
  const [imgData, setImgData] = useState([]);
  const [page, setPage] = useState(2);
  let message = "Loading...";

  const getData = async () => {
    const { data } = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=15`,
    );
  setImgData((prev) => [...prev, ...data]);
    console.log(data);
  };

  if (imgData.length > 0) {
    message = (
      <>
        {imgData.map((elem, idx) => {
          return (
           <ImgCardUI key={idx} data={elem}/>
          );
        })}
      </>
    );
  }


  useEffect(() => {
  
    getData()
  }, [page])
  


//useeffect for handle scroll 


  useEffect(() => {
  const handleScroll = () => {
    const bottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 100;

    if (bottom) {
      setPage((prev) => prev + 1);
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <div className="p-4">
      
      <h1 className="font-bold text-3xl text-center mb-2 font-serif">Galaxetry</h1>

      <div className="main  columns-2 md:columns-4 ">{message}</div>
    </div>
  );
};

export default App;
