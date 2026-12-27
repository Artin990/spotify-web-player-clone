import { useContext } from "react";
import { Clock } from "lucide-react";
import {
  PlayerContext,
  albumsData,
  songsData,
} from "../../../Context/PlayerContext";

export default function DisplayAlbum({ albumId }) {
  const { playWithId } = useContext(PlayerContext);
  const albumData = albumsData[albumId] || albumsData[0];

  return (
    <>
      <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
        <img className="w-48 rounded" src={albumData.image} alt="" />
        <div className="flex flex-col">
          <p>Playlist</p>
          <h2 className="text-5xl font-bold mb-4 md:text-7xl">
            {albumData.name}
          </h2>
          <h4>{albumData.desc}</h4>
          <p className="mt-1 flex items-center gap-1.5 text-sm">
            <img
              className="inline-block w-5"
              src={`${import.meta.env.BASE_URL}assets/spotify_logo.svg`}
              alt=""
            />
            <b>Spotify</b> • 1,323,154 likes • <b>50 songs,</b> about 2 hr 30 min
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">
        <p>
          <b className="mr-4">#</b>Title
        </p>
        <p>Album</p>
        <p className="hidden sm:block">Date Added</p>
        <Clock className="m-auto w-4 h-4" />
      </div>
      <hr className="border-white/20" />

      {songsData.map((item, index) => (
        <div
          key={item.id}
          onClick={() => playWithId(item.id)}
          className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer rounded transition-colors"
        >
          <p className="text-white flex items-center">
            <b className="mr-4 text-[#a7a7a7]">{index + 1}</b>
            <img className="inline w-10 mr-5 rounded" src={item.image} alt="" />
            {item.name}
          </p>
          <p className="text-[15px]">{albumData.name}</p>
          <p className="text-[15px] hidden sm:block">5 days ago</p>
          <p className="text-[15px] text-center">{item.duration}</p>
        </div>
      ))}
    </>
  );
}
