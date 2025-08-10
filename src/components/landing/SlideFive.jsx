import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Avatar, Blockquote, Rating } from "flowbite-react";
import { review, from, photoURL, profession, reviews } from "../../constants";

const SlideFive = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    arrows: false,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const renderStars = (review) => {
    const filledStars = Math.floor(review.rating); // Get the whole number part
    const emptyStars = 5 - filledStars; // Get the remaining empty stars

    const filledStarsArray = Array(filledStars).fill(1); // Create an array of filled stars
    const emptyStarsArray = Array(emptyStars).fill(1); // Create an array of empty stars

    return [
      ...filledStarsArray.map((_, i) => <Rating.Star key={`filled-${i}`} />),
      ...emptyStarsArray.map((_, i) => (
        <Rating.Star
          key={`empty-${i}`}
          fill="false"
          color="black"
          className="dark:fill-white"
        />
      )),
    ];
  };

  return (
    <div className="dark:bg-black">
      <Slider {...settings}>
        {reviews.map((review, index) => (
          <div key={index} className="w-full">
            <figure className="max-w-screen-md mx-auto py-16 flex flex-col items-center dark:bg-black">
              <div className="mb-4 flex items-center">
                <Rating size="md">{renderStars(review)}</Rating>
              </div>
              <Blockquote>
                <p className="text-xs lg:text-sm max-md:px-2 font-bold text-black dark:text-white text-center">
                  {review.data}
                </p>
              </Blockquote>
              <figcaption className="mt-6 flex items-center space-x-3 max-lg:px-3">
                <Avatar
                  rounded
                  size="xs"
                  img={review.photo}
                  alt="profile picture"
                />
                <div className="flex items-center divide-x-2 divide-black dark:divide-white">
                  <cite className="pr-3 font-bold text-black dark:text-white max-sm:text-xs text-sm">
                    {review.username}
                  </cite>
                  <cite className="pl-3 text-sm font-normal text-black dark:text-white max-md:text-xs">
                    {review.profession}
                  </cite>
                </div>
              </figcaption>
            </figure>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SlideFive;
