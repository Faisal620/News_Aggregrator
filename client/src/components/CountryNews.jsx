import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import EverythingCard from "./EverythingCard";
import Loader from "./Loader";

function CountryNews() {
  const { iso } = useParams();           // "IN", "US", "AU"
  const country = iso.toLowerCase();     // convert to "in", "us", "au"

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const pageSize = 9;

  useEffect(() => {
    async function fetchCountryNews() {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://news-aggregator-dusky.vercel.app/country/${country}?page=${page}&pageSize=${pageSize}`
        );

        const json = await res.json();

        if (json.success) {
          setTotalResults(json.data.totalResults || json.data.articles.length);
          setData(json.data.articles);
        } else {
          setError(json.message || "No news found for this country.");
        }
      } catch (error) {
        setError("Failed to fetch news. Please try again later.");
      }

      setIsLoading(false);
    }

    fetchCountryNews();
  }, [country, page]);

  function handlePrev() {
    setPage((prev) => prev - 1);
  }

  function handleNext() {
    setPage((prev) => prev + 1);
  }

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-28 mb-8">
        Country News: <span className="uppercase">{iso}</span>
      </h1>

      {error && (
        <div className="text-red-500 text-center my-4">{error}</div>
      )}

      <div className="my-10 cards grid lg:place-content-center md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 xs:grid-cols-1 xs:gap-4 md:gap-10 lg:gap-14 md:px-16 xs:p-3">
        {!isLoading ? (
          data.length > 0 ? (
            data.map((article, index) => (
              <EverythingCard
                key={index}
                title={article.title}
                description={article.description}
                imgUrl={article.urlToImage}
                publishedAt={article.publishedAt}
                url={article.url}
                author={article.author}
                source={article.source?.name}
              />
            ))
          ) : (
            <p className="text-center text-lg opacity-80">
              No news found for this country.
            </p>
          )
        ) : (
          <Loader />
        )}
      </div>

      {!isLoading && data.length > 0 && (
        <div className="pagination flex justify-center gap-14 my-10 items-center">
          <button
            disabled={page <= 1}
            className="pagination-btn"
            onClick={handlePrev}
          >
            Prev
          </button>

          <p className="font-semibold opacity-80">
            {page} of {Math.ceil(totalResults / pageSize)}
          </p>

          <button
            disabled={page >= Math.ceil(totalResults / pageSize)}
            className="pagination-btn"
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default CountryNews;
