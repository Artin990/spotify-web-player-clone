import { createContext, useEffect, useRef, useState } from "react";

export const albumsData = [
  {
    id: 0,
    name: "Top 50 Global",
    image: `${import.meta.env.BASE_URL}assets/album1.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#2a4365",
  },
  {
    id: 1,
    name: "Top 50 India",
    image: `${import.meta.env.BASE_URL}assets/album2.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#22543d",
  },
  {
    id: 2,
    name: "Trending India",
    image: `${import.meta.env.BASE_URL}assets/album3.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#742a2a",
  },
  {
    id: 3,
    name: "Trending Global",
    image: `${import.meta.env.BASE_URL}assets/album4.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#44337a",
  },
  {
    id: 4,
    name: "Mega Hits",
    image: `${import.meta.env.BASE_URL}assets/album5.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#234e52",
  },
  {
    id: 5,
    name: "Happy Favorites",
    image: `${import.meta.env.BASE_URL}assets/album6.svg`,
    desc: "Your weekly update of the most played tracks right now",
    bgColor: "#744210",
  },
];

export const songsData = [
  {
    id: 0,
    name: "Song One",
    image: `${import.meta.env.BASE_URL}assets/song1.svg`,
    file: `${import.meta.env.BASE_URL}assets/song1.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 1,
    name: "Song Two",
    image: `${import.meta.env.BASE_URL}assets/song2.svg`,
    file: `${import.meta.env.BASE_URL}assets/song2.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 2,
    name: "Song Three",
    image: `${import.meta.env.BASE_URL}assets/song3.svg`,
    file: `${import.meta.env.BASE_URL}assets/song3.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 3,
    name: "Song Four",
    image: `${import.meta.env.BASE_URL}assets/song4.svg`,
    file: `${import.meta.env.BASE_URL}assets/song4.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 4,
    name: "Song Five",
    image: `${import.meta.env.BASE_URL}assets/song5.svg`,
    file: `${import.meta.env.BASE_URL}assets/song5.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 5,
    name: "Song Six",
    image: `${import.meta.env.BASE_URL}assets/song6.svg`,
    file: `${import.meta.env.BASE_URL}assets/song6.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 6,
    name: "Song Seven",
    image: `${import.meta.env.BASE_URL}assets/song7.svg`,
    file: `${import.meta.env.BASE_URL}assets/song7.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
  {
    id: 7,
    name: "Song Eight",
    image: `${import.meta.env.BASE_URL}assets/song8.svg`,
    file: `${import.meta.env.BASE_URL}assets/song8.wav`,
    desc: "Put a smile on your face with these happy tunes",
    duration: "0:12",
  },
];

export const PlayerContext = createContext();

export default function PlayerContextProvider({ children }) {
  const audioRef = useRef(null);
  const seekBg = useRef(null);
  const seekBar = useRef(null);

  const [track, setTrack] = useState(songsData[0]);
  const [playStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  const [history, setHistory] = useState([null]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const selectedAlbumId = history[historyIndex];

  const navigateTo = (albumId) => {
    if (albumId === selectedAlbumId) return;
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(albumId);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const openAlbum = (id) => navigateTo(id);
  const goHome = () => navigateTo(null);
  const goBack = () => {
    if (historyIndex > 0) setHistoryIndex((prev) => prev - 1);
  };
  const goForward = () => {
    if (historyIndex < history.length - 1) setHistoryIndex((prev) => prev + 1);
  };

  const play = () => {
    if (!audioRef.current) return;
    audioRef.current.play();
    setPlayStatus(true);
  };

  const pause = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setPlayStatus(false);
  };

  const playWithId = (id) => {
    const selected = songsData[id];
    if (!selected) return;
    setTrack(selected);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
        setPlayStatus(true);
      }
    }, 0);
  };

  const previous = () => {
    if (track.id > 0) {
      playWithId(track.id - 1);
    }
  };

  const next = () => {
    if (track.id < songsData.length - 1) {
      playWithId(track.id + 1);
    }
  };

  const seekSong = (e) => {
    if (!audioRef.current || !seekBg.current || !audioRef.current.duration) return;
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekBg.current.offsetWidth) *
      audioRef.current.duration;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (!audio.duration || !seekBar.current) return;
      seekBar.current.style.width = `${Math.floor(
        (audio.currentTime / audio.duration) * 100
      )}%`;
      setTime({
        currentTime: {
          second: Math.floor(audio.currentTime % 60),
          minute: Math.floor(audio.currentTime / 60),
        },
        totalTime: {
          second: Math.floor(audio.duration % 60),
          minute: Math.floor(audio.duration / 60),
        },
      });
    };

    const handleEnded = () => {
      setPlayStatus(false);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    play,
    pause,
    playWithId,
    previous,
    next,
    seekSong,
    selectedAlbumId,
    openAlbum,
    goHome,
    goBack,
    goForward,
    canGoBack: historyIndex > 0,
    canGoForward: historyIndex < history.length - 1,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  );
}
