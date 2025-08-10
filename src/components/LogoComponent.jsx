import React, { useEffect } from "react";
import Logo from "@/assets/logo.svg";
import DarkLogo from "@/assets/darkLogo.svg";
import { websiteURL } from "../constants";
import { useTheme } from '../Context/ThemeContext';

const LogoComponent = () => {
  const { theme } = useTheme();
  function redirectHome() {
    window.location.href = websiteURL;
  }

  // useEffect(() => {
  //   isDarkMode = sessionStorage.getItem("darkMode");
  // }, [window.sessionStorage.getItem("darkMode")]);

  return (
    <img
      alt="logo"
      src={theme ? DarkLogo : Logo}
      className="mr-3 h-9"
      onClick={redirectHome}
    />
  );
};

export default LogoComponent;
