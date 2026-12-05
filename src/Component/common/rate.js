import React from "react";
import { Rating } from "semantic-ui-react";

const RatingExampleHeart = ({ max }) => (
  <Rating size="mini" icon="star" rating={max} maxRating={5} disabled />
);

export default RatingExampleHeart;
