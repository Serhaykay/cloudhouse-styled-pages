import React, { useState } from "react";

// Shows the project screenshot. Until it loads, or if it can't, a drawn cover
// with the project name stands in, so there is never a broken image.
const ProjectCover = ({ src, title }) => {
  const [status, setStatus] = useState("loading");

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand via-[#1A0C3F] to-black p-8">
        <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl">
          <div className="flex gap-1.5 border-b border-black/10 px-3 py-2">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-black/15" />)}
          </div>
          <div className="px-5 py-6">
            <p className="font-display text-xl font-bold leading-snug text-black">{title}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => <span key={i} className="h-10 rounded-md bg-mist" />)}
            </div>
          </div>
        </div>
      </div>
      {status !== "failed" && (
        <img
          src={src}
          alt=""
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          className={`absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105 ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
};

export default ProjectCover;
