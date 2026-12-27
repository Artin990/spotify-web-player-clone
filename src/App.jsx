import { useContext } from "react";
import Sidebar from "./Components/Sidebar";
import Player from "./Components/Player";
import Home from "./Pages/Home";
import { PlayerContext } from "./Context/PlayerContext";

export default function App() {
  const { audioRef, track } = useContext(PlayerContext);

  return (
    <div className="h-screen bg-black">
      <div className="h-[90%] flex">
        <Sidebar />
        <Home />
      </div>
      <Player />
      <audio ref={audioRef} src={track.file} preload="auto" />
    </div>
  );
}
