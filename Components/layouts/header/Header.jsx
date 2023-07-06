import Burger from "Components/ui/burger/Burger";
import Logo from "Components/ui/logo/Logo";
import SearchBar from "Components/ui/searchbar/SearchBar";
import React, { useRef } from "react";
import useElementPosition from "common/window/useElementPosition";
import Menu from "../menu/Menu";
import HelperSide from "./HelperSide";

const Header = (props) => {
  const headerRef = useRef(null);
  useElementPosition(headerRef, { globalName: "header"});

  return (
    <header
      ref={headerRef}
      id="header"
      className="fixed w-full font-noto border-b flex items-center gap-0 lg:gap-6 2xl:gap-16  text-mainColor lg:px-4 2xl:px-4  bg-white flex-row py-3 transition ease-in-out z-[100]">
      <Logo />
      <Burger />
      <SearchBar />
      <Menu />
      <HelperSide />
    </header>
  );
};

export default Header;
