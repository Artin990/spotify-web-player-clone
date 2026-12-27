import { useContext } from "react";
import {
  ListMusic,
  Maximize2,
  Mic2,
  MonitorSpeaker,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { PlayerContext } from "../../Context/PlayerContext";

const formatSecond = (sec) => (sec < 10 ? `0${sec}` : sec);

export default function Player() {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
  } = useContext(PlayerContext);

  return (
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12 rounded" src={track.image} alt="" />
        <div>
          <p className="font-medium">{track.name}</p>
          <p className="text-xs text-white/70">{track.desc.slice(0, 18)}...</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1 m-auto">
        <div className="flex gap-4 items-center">
          <Shuffle className="w-4 h-4 cursor-pointer text-white/75 hover:text-white" />
          <SkipBack
            onClick={previous}
            className="w-4 h-4 cursor-pointer text-white/85 hover:text-white"
          />
          {playStatus ? (
            <Pause
              onClick={pause}
              className="w-5 h-5 cursor-pointer text-white hover:scale-110 transition-transform"
            />
          ) : (
            <Play
              onClick={play}
              className="w-5 h-5 cursor-pointer text-white hover:scale-110 transition-transform"
            />
          )}
          <SkipForward
            onClick={next}
            className="w-4 h-4 cursor-pointer text-white/85 hover:text-white"
          />
          <Repeat className="w-4 h-4 cursor-pointer text-white/75 hover:text-white" />
        </div>

        <div className="flex items-center gap-5">
          <p className="text-xs text-white/80 min-w-[32px] text-right">
            {time.currentTime.minute}:{formatSecond(time.currentTime.second)}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="w-[60vw] max-w-[500px] bg-gray-300/40 rounded-full cursor-pointer"
          >
            <hr
              ref={seekBar}
              className="h-1 border-none w-0 bg-green-500 rounded-full"
            />
          </div>
          <p className="text-xs text-white/80 min-w-[32px]">
            {time.totalTime.minute}:{formatSecond(time.totalTime.second)}
          </p>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-2 opacity-75">
        <Play className="w-4 h-4 cursor-pointer" />
        <Mic2 className="w-4 h-4 cursor-pointer" />
        <ListMusic className="w-4 h-4 cursor-pointer" />
        <MonitorSpeaker className="w-4 h-4 cursor-pointer" />
        <Volume2 className="w-4 h-4 cursor-pointer" />
        <div className="w-20 bg-slate-50 h-1 rounded" />
        <Maximize2 className="w-4 h-4 cursor-pointer" />
      </div>
    </div>
  );
}
