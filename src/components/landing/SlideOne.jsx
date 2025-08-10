import React from "react";
import slide from "@/assets/slideOneNew.png";
import { useNavigate } from "react-router-dom";

const SlideOne = () => {
  const navigate = useNavigate();

  function redirectSignIn() {
    navigate("/signin");
  }
  function redirectSignUp() {
    navigate("/signup");
  }

  return (
    <div className="flex flex-col items-center dark:bg-black pt-0 pb-5 md:pt-10 md:pb-20">
      <h1 className="text-4xl max-md:text-2xl font-black text-center mt-20 max-xl:px-4 dark:text-white">
        AI Learning Made Effortless: Earn Certifications, Land Your Dream Job,
        and Stay Ahead!
      </h1>

      <p className="text-center text-1xl text-black mt-6 max-w-1xl font-medium max-md:text-xs dark:text-white mx-20 max-md:mx-6">
        {/* Revolutionize your learning journey with our AI Course Generator SaaS
                Effortlessly create engaging and personalized courses tailored to your needs */}
        Experience the Future of Learning with Our AI-Powered Platform:
        Empowering students, graduates, and professionals through self-paced,
        project-driven courses tailored to real-world challenges. Whether you're
        upskilling, preparing for internships, or pivoting to a new career, we
        provide a comprehensive suite of customized learning paths, hands-on
        assessments, and industry-recognized certifications.
      </p>
      <p className="text-center text-1xl text-black mt-6 max-w-1xl font-medium max-md:text-xs dark:text-white mx-20 max-md:mx-6">
        Master in-demand skills like web development, data analysis, creative
        design, and much more. Build responsive websites from scratch, analyze
        complex datasets to uncover insights, and create visually stunning
        designs that stand out. Our platform focuses on fostering practical
        skills through real-world projects, ensuring you’re not just learning
        but applying knowledge effectively.
      </p>

      <div className="flex space-x-4 mb-8 mt-6">
        <button
          onClick={redirectSignIn}
          className="border-black text-black border px-3 py-2 font-medium dark:border-white dark:text-white"
        >
          SignIn
        </button>
        <button
          onClick={redirectSignUp}
          className="bg-black text-white px-3 py-2 font-medium dark:bg-white dark:text-black"
        >
          SignUp
        </button>
      </div>

      <img
        src={slide}
        alt="Your Alt Text"
        // className="w-full max-w-screen-xl mx-auto my-10 md:my-10"
        className="w-[70%]"
      />
    </div>
  );
};

export default SlideOne;
