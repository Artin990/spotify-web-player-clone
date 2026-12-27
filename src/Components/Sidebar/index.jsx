import { useContext } from "react";
import { ArrowRight, Home, Library, Plus, Search } from "lucide-react";
import { PlayerContext } from "../../Context/PlayerContext";

export default function Sidebar() {
  const { goHome } = useContext(PlayerContext);

  return (
    <aside className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
      <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
        <button
          type="button"
          onClick={goHome}
          className="flex items-center gap-3 pl-8 cursor-pointer bg-transparent border-0 text-white hover:text-green-400 transition-colors"
        >
          <Home className="w-6 h-6" />
          <p className="font-bold">Home</p>
        </button>

        <div className="flex items-center gap-3 pl-8 cursor-pointer text-white/80 hover:text-white transition-colors">
          <Search className="w-6 h-6" />
          <p className="font-bold">Search</p>
        </div>
      </div>

      <div className="bg-[#121212] h-[85%] rounded">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Library className="w-8 h-8" />
            <p className="font-semibold">Your Library</p>
          </div>
          <div className="flex items-center gap-3">
            <ArrowRight className="w-5 h-5 cursor-pointer text-white/70 hover:text-white" />
            <Plus className="w-5 h-5 cursor-pointer text-white/70 hover:text-white" />
          </div>
        </div>

        <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4">
          <h1>Create your first playlist</h1>
          <p className="font-light text-sm text-white/80">
            it&apos;s easy we will help you
          </p>
          <button
            type="button"
            className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 cursor-pointer hover:scale-105 transition-transform"
          >
            Create Playlist
          </button>
        </div>

        <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4 mt-4">
          <h1>Let&apos;s findsome podcasts to follow</h1>
          <p className="font-light text-sm text-white/80">
            we&apos;ll keep you update on new episodes
          </p>
          <button
            type="button"
            className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 cursor-pointer hover:scale-105 transition-transform"
          >
            Browse podcasts
          </button>
        </div>
      </div>
    </aside>
  );
}
