import React from "react";

function EverythingCard(props) {
  return (
    <div
      className="everything-card mt-10 p-5 rounded-lg shadow-md"
      style={{
        background: "var(--primary)",
        color: "var(--txt)",
      }}
    >
      {/* Title */}
      <b className="title block mb-2">{props.title}</b>

      {/* News Image */}
      <div className="everything-card-img mx-auto mb-3">
        <img
          className="everything-card-img rounded-md"
          src={props.imgUrl}
          alt="news"
        />
      </div>

      {/* Description */}
      <div className="description mb-2">
        <p className="description-text leading-7" style={{ color: "var(--txt)" }}>
          {props.description?.substring(0, 200) || "No description available."}
        </p>
      </div>

      {/* Info */}
      <div className="info mt-3">
        
        {/* Source */}
        <div className="source-info flex items-center gap-2 mb-2">
          <span className="font-semibold" style={{ color: "var(--txt)" }}>
            Source:
          </span>

          <a
            href={props.url}
            target="_blank"
            className="underline break-words"
            style={{ color: "var(--heading)" }}
          >
            {props.source?.substring(0, 70) || "Unknown"}
          </a>
        </div>

        {/* Author + Time */}
        <div className="origin flex flex-col gap-1">
          <p className="origin-item">
            <span className="font-semibold" style={{ color: "var(--txt)" }}>
              Author:
            </span>{" "}
            {props.author || "Unknown"}
          </p>

          <p className="origin-item">
            <span className="font-semibold" style={{ color: "var(--txt)" }}>
              Published At:
            </span>{" "}
            {props.publishedAt}
          </p>
        </div>
      </div>
    </div>
  );
}

export default EverythingCard;
