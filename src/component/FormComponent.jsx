import React, { useState } from "react";
import { Check, Copy, SquareArrowOutUpRight } from "lucide-react";
import useUrl from "../context/urlContext.jsx";

const backend_url = import.meta.env.VITE_BACKEND_URL;

const FormComponent = () => {
  const [url, setUrl] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  const { shortUrl, loading, error, shortenUrl } = useUrl();

  const handleChangeUrl = (e) => {
    setUrl(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url.trim()) return;

    await shortenUrl(url);
    setIsCopied(false);
  };

  const handleCopy = async () => {
    if (!shortUrl) return;

    try {
      await navigator.clipboard.writeText(`${backend_url}/${shortUrl}`);
      setIsCopied(true);

      setTimeout(() => setIsCopied(false), 5000);
    } catch (error) {
      console.error("Copy failed", error);
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-[#e6e6e6] relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded shadow p-4 bg-[#eeeeeefa] w-100">
        <h1 className="font-semibold text-xl text-[#252525] text-center">
          URL Shortener
        </h1>
        <p className="text-center text-[.7rem]">Paste a long URL to shorten.</p>
        <form className="" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your long URL here..."
            className="border w-full rounded-md my-4 px-3 py-2 text-[.8rem] placeholder:text-[.7rem] border-[#cccccc]"
            value={url}
            onChange={handleChangeUrl}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 bg-[#3d84e7] text-white rounded-md text-[.8rem] ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-[#3e7ed7]"}`}
          >
            {loading ? "Loading..." : "Shorten URL"}
          </button>
        </form>
        {shortUrl && (
          <div className="mt-5 border-t border-[#cccccc] pt-6">
            <h2 className="mb-2 text-[.8rem] font-medium">Shortened URL:</h2>
            <div className="flex items-center justify-between border border-[#cccccc] bg-[#e6e6e6] px-2 text-[.9rem] h-10 rounded">
              <p className="text-[.7rem] text-[#095efd]">
                {backend_url}/{shortUrl}
              </p>
              <span className="flex items-center justify-center gap-1">
                <button
                  onClick={handleCopy}
                  disabled={isCopied}
                  className={`p-2 flex items-center gap-1 text-[.7rem] ${isCopied ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                >
                  <Copy className="" size={15} />
                  <span>Copy</span>
                </button>
                <a
                  href={`${backend_url}/${shortUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[.7rem] text-[#095efd]"
                >
                  <SquareArrowOutUpRight size={15} />
                </a>
              </span>
            </div>
          </div>
        )}

        {isCopied && (
          <p className="flex items-center gap-1 text-[.7rem] text-green-600 mt-3">
            <Check size={15} />
            Link Copied to clipboard!
          </p>
        )}
        {error && (
          <p className="flex items-center gap-1 text-[.7rem] text-red-400 mt-3">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default FormComponent;
