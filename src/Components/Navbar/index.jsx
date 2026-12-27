import { useContext, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PlayerContext } from "../../Context/PlayerContext";

const filterTabs = ["All", "Music", "Podcasts"];

export default function Navbar() {
  const { goBack, goForward, canGoBack, canGoForward } =
    useContext(PlayerContext);
  const [activeTab, setActiveTab] = useState("All");

  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            aria-label="Go back"
            className={`w-8 h-8 rounded-2xl bg-black p-1.5 flex items-center justify-center cursor-pointer transition-opacity ${
              canGoBack ? "opacity-100 hover:bg-zinc-900" : "opacity-40 cursor-default"
            }`}
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <button
            type="button"
            onClick={goForward}
            disabled={!canGoForward}
            aria-label="Go forward"
            className={`w-8 h-8 rounded-2xl bg-black p-1.5 flex items-center justify-center cursor-pointer transition-opacity ${
              canGoForward
                ? "opacity-100 hover:bg-zinc-900"
                : "opacity-40 cursor-default"
            }`}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer hover:scale-105 transition-transform">
            Explore Premium
          </p>
          <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer hover:bg-zinc-900 transition-colors">
            Install App
          </p>
          <p className="bg-purple-500 text-black w-7 h-7 rounded-full flex items-center justify-center cursor-pointer">
            A
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 rounded-2xl cursor-pointer transition-colors ${
              activeTab === tab
                ? "bg-white text-black"
                : "bg-black text-white hover:bg-zinc-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </>
  );
}
