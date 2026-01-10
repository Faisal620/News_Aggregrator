import React, { useState } from "react";
import { Link } from "react-router-dom";
import countries from "./countries";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowDown } from "@fortawesome/free-solid-svg-icons";

function Header({ darkMode, setDarkMode }) {
  const [active, setActive] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  let category = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
    "politics",
  ];

  return (
    <header>
      <nav className="fixed top-0 left-0 w-full h-auto bg-gray-800 z-10 flex items-center justify-around">
        <h3 className="relative heading font-bold md:basis-1/6 text-2xl xs:basis-4/12 z-50 mb-5 mt-5">
          News_Aggregator
        </h3>

        <ul
          className={
            active
              ? "nav-ul flex gap-11 md:gap-14 xs:gap-12 lg:basis-3/6 md:basis-4/6 md:justify-end active"
              : "nav-ul flex gap-14 lg:basis-3/6 md:basis-4/6 justify-end"
          }
        >
          <li>
            <Link
              className="no-underline font-semibold"
              to="/"
              onClick={() => {
                setActive(!active);
              }}
            >
              All News
            </Link>
          </li>

          {/* CATEGORY DROPDOWN */}
          <li className="dropdown-li">
            <button
              className="no-underline font-semibold flex items-center gap-2"
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown);
                setShowCountryDropdown(false);
              }}
            >
              Top-Headlines
              <FontAwesomeIcon
                className={
                  showCategoryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
                icon={faCircleArrowDown}
              />
            </button>

            <ul
              className={
                showCategoryDropdown ? "dropdown p-2 show-dropdown" : "dropdown p-2"
              }
            >
              {category.map((element, index) => (
                <li
                  key={index}
                  onClick={() => {
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Link
                    to={"/top-headlines/" + element}
                    className="flex gap-3 capitalize"
                    onClick={() => {
                      setActive(false);
                    }}
                  >
                    {element}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* COUNTRY DROPDOWN */}
          <li className="dropdown-li">
            <button
              className="no-underline font-semibold flex items-center gap-2"
              onClick={() => {
                setShowCountryDropdown(!showCountryDropdown);
                setShowCategoryDropdown(false);
              }}
            >
              Country
              <FontAwesomeIcon
                className={
                  showCountryDropdown
                    ? "down-arrow-icon down-arrow-icon-active"
                    : "down-arrow-icon"
                }
                icon={faCircleArrowDown}
              />
            </button>

            <ul
              className={
                showCountryDropdown ? "dropdown p-2 show-dropdown" : "dropdown p-2"
              }
            >
              {countries.map((element, index) => (
                <li
                  key={index}
                  onClick={() => {
                    setShowCountryDropdown(false);
                  }}
                >
                  <Link
                    to={"/country/" + element?.iso_2_alpha}
                    className="flex gap-3"
                    onClick={() => {
                      setActive(false);
                    }}
                  >
                    <img
                      src={element?.png}
                      srcSet={`https://flagcdn.com/32x24/${element?.iso_2_alpha}.png 2x`}
                      alt={element?.countryName}
                      className="flags"
                    />
                    <span>{element?.countryName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* 🌙 DARK MODE TOGGLE */}
          <li>
            <label className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              <i className="fas fa-moon"></i>
              <i className="fas fa-sun"></i>
              <span className="ball"></span>
            </label>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <div
          className={
            active
              ? "ham-burger z-index-100 ham-open"
              : "ham-burger z-index-100"
          }
          onClick={() => {
            setActive(!active);
          }}
        >
          <span className="lines line-1"></span>
          <span className="lines line-2"></span>
          <span className="lines line-3"></span>
        </div>
      </nav>
    </header>
  );
}

export default Header;
