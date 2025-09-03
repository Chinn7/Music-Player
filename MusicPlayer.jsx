import React, { useState, useRef, useEffect } from "react";
import { FaPlay, FaPause, FaForward, FaBackward } from "react-icons/fa";
import playlistsData from "../components/playlists";

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  // Handle play/pause
  const togglePlay = () => {
    if (!currentTrack) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Update progress
  useEffect(() => {
    if (!audioRef.current) return;

    const timeUpdateHandler = () => setProgress(audioRef.current.currentTime);
    const loadedHandler = () => setDuration(audioRef.current.duration);

    audioRef.current.addEventListener("timeupdate", timeUpdateHandler);
    audioRef.current.addEventListener("loadedmetadata", loadedHandler);

    return () => {
      if (!audioRef.current) return;
      audioRef.current.removeEventListener("timeupdate", timeUpdateHandler);
      audioRef.current.removeEventListener("loadedmetadata", loadedHandler);
    };
  }, [currentTrack]);

  // Format time
  const formatTime = (secs) => {
    if (!secs) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🎵 Music Player</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Library */}
        <div className="bg-gray-900 rounded-2xl shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-4">Library</h2>
          {playlistsData.map((playlist) => (
            <div key={playlist.id} className="mb-4">
              <h3 className="font-semibold text-lg">{playlist.name}</h3>
              <p className="text-gray-400 text-sm mb-2">{playlist.genre}</p>
              <ul className="space-y-2">
                {playlist.tracks.map((track) => (
                  <li
                    key={track.id}
                    onClick={() => {
                      setCurrentTrack(track);
                      setIsPlaying(true);
                      setTimeout(() => audioRef.current.play(), 100);
                    }}
                    className="flex items-center gap-3 cursor-pointer hover:bg-gray-800 p-2 rounded-lg"
                  >
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="w-12 h-12 rounded-md"
                    />
                    <div>
                      <p className="font-medium">{track.title}</p>
                      <p className="text-gray-400 text-sm">{track.artist}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Now Playing */}
        <div className="bg-gray-900 rounded-2xl shadow-lg p-4 flex flex-col items-center">
          {currentTrack ? (
            <>
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-40 h-40 rounded-xl shadow-lg"
              />
              <h3 className="mt-4 font-semibold">{currentTrack.title}</h3>
              <p className="text-gray-400">{currentTrack.artist}</p>
              <div className="flex gap-4 mt-4 text-xl">
                <button><FaBackward /></button>
                <button
                  onClick={togglePlay}
                  className="bg-indigo-600 px-4 py-2 rounded-full hover:bg-indigo-700"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>
                <button><FaForward /></button>
              </div>

              {/* Progress Bar */}
              <div className="w-full mt-4">
                <input
                  type="range"
                  value={progress}
                  max={duration}
                  onChange={(e) => {
                    audioRef.current.currentTime = e.target.value;
                    setProgress(e.target.value);
                  }}
                  className="w-full accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-400">Select a track to play</p>
          )}
        </div>

        {/* Queue */}
        <div className="bg-gray-900 rounded-2xl shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-4">Queue</h2>
          <p className="text-gray-400">Feature coming soon…</p>
        </div>
      </div>

      {/* Hidden Audio Player */}
      <audio ref={audioRef} src={currentTrack?.url} />
    </div>
  );
}