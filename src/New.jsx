import React from "react";
import { Carousel } from "antd";
const contentStyle = {
  margin: 0,
  height: "600px",
  color: "#fff",
  width: "100%",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};
const New = () => {
  const onChange = (currentSlide) => {
    console.log(currentSlide);
  };
  return (
    <Carousel afterChange={onChange}>
      <div className="news">
        <h3 style={contentStyle}>
          <img
            src="https://wallpaperaccess.com/full/5156914.jpg"
            alt="item1"
            className="news"
            style={{ height: "600px", width: "100%" }}
          />
        </h3>
      </div>
      <div>
        <h3 style={contentStyle}>
          <img
            src="https://4kwallpapers.com/images/walls/thumbs_3t/17052.jpg"
            alt="item2"
            style={{ height: "600px", width: "100%" }}
          />
        </h3>
      </div>
      <div>
        <h3 style={contentStyle}>
          <img
            src="https://4kwallpapers.com/images/walls/thumbs_3t/13778.jpg"
            alt="item3"
            style={{ height: "600px", width: "100%" }}
          />
        </h3>
      </div>
      <div>
        <h3 style={contentStyle}>
          <img
            src="https://wallpaperaccess.com/full/1076811.jpg"
            alt="item4"
            style={{ height: "600px", width: "100%" }}
          />
        </h3>
      </div>
    </Carousel>
  );
};
export default New;
