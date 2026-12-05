import React from "react";

const Avatar = ({ name }) => {
  const stringToColor = function (str) {
    let hash = 0;
    for (let i = 0; i < str?.length; i++)
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    let colour = "#";
    for (let i = 0; i < 3; i++) {
      let value = (hash >> (i * 8)) & 0xf;
      colour += value.toString(16).substring(0, 2);
    }
    return colour;
  };

  const backgroundColor = stringToColor(name?.substring(0, 4));
  return (
    <div
      style={{ "background-color": backgroundColor }}
      className={`w-10 h-10 text-backgroundGray pt-1.5  rounded-full text-center`}
    >
      {name?.substring(0, 2).toUpperCase()}
    </div>
  );
};

export default Avatar;
