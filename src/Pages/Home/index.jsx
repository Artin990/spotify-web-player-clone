import { useContext, useEffect, useRef } from "react";
import Navbar from "../../Components/Navbar";
import {
  PlayerContext,
  albumsData,
  songsData,
} from "../../Context/PlayerContext";
import AlbumItem from "./AlbumItem";
import SongItem from "./SongItem";
import DisplayAlbum from "./DisplayAlbum";

export default function Home() {
  const displayRef = useRef(null);
  const { selectedAlbumId } = useContext(PlayerContext);

  const isAlbum = selectedAlbumId !== null && selectedAlbumId !== undefined;
  const bgColor = isAlbum
    ? albumsData[selectedAlbumId]?.bgColor || "#121212"
    : "#121212";

  useEffect(() => {
    if (!displayRef.current) return;
    if (isAlbum) {
      displayRef.current.style.background = `linear-gradient(${bgColor}, #121212)`;
    } else {
      displayRef.current.style.background = "#121212";
    }
  }, [isAlbum, bgColor]);

  return (
    <div
      ref={displayRef}
      className="w-full m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0"
    >
      <Navbar />

      {isAlbum ? (
        <DisplayAlbum albumId={selectedAlbumId} />
      ) : (
        <>
          <div className="mb-4">
            <h1 className="my-5 font-bold text-2xl">Featured Charts</h1>
            <div className="flex overflow-auto">
              {albumsData.map((item) => (
                <AlbumItem
                  key={item.id}
                  name={item.name}
                  desc={item.desc}
                  id={item.id}
                  image={item.image}
                />
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h1 className="my-5 font-bold text-2xl">
              Today&apos;s biggest hits
            </h1>
            <div className="flex overflow-auto">
              {songsData.map((item) => (
                <SongItem
                  key={item.id}
                  name={item.name}
                  desc={item.desc}
                  id={item.id}
                  image={item.image}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
