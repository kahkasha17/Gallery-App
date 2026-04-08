import React from "react";

const ImgCardUI = ({data}) => {
  return (
    <>
    <a href={data.url} target="_blank">
     <img
        src={data.download_url}
        alt="img not found"
        className="object-cover rounded-xl w-full mb-3"
      />

    </a>
     
    </>
  );
};

export default ImgCardUI;
