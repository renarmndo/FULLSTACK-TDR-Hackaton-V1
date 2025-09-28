"use client";

import React, { useState } from "react";
import { Play, Crown, Instagram } from "lucide-react";

const BestPage = () => {
  const [playingVideo, setPlayingVideo] = useState(null);

  const contentData = [
    {
      id: 1,
      rank: "2",
      title: "Daily Ride ke Kampus dengan Matic Racing Look",
      username: "@fitrainrider",
      date: "3 Oktober 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=600&fit=crop&crop=faces",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      platform: "instagram",
      borderColor: "border-red-500",
    },
    {
      id: 2,
      rank: "👑",
      title: "Tips Modifikasi Knalpot untuk Suara Lebih Gahar",
      username: "@andimotor_20",
      date: "2 Oktober 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400&h=600&fit=crop&crop=faces",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      platform: "tiktok",
      borderColor: "border-orange-500",
      isWinner: true,
    },
    {
      id: 3,
      rank: "3",
      title: "Vlog Touring Malang - Bromo Bareng Komunitas",
      username: "bayu_touring",
      date: "4 Oktober 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1543429515-c0ce3e19e2b4?w=400&h=600&fit=crop&crop=faces",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      platform: "tiktok",
      borderColor: "border-red-500",
    },
  ];

  const handlePlayVideo = (id) => {
    setPlayingVideo(playingVideo === id ? null : id);
  };

  const PlatformIcon = ({ platform }) => {
    if (platform === "instagram") {
      return <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />;
    }
    return (
      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded flex items-center justify-center">
        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-black rounded-sm"></div>
      </div>
    );
  };

  return (
    <section className="bg-gray-100 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-20">
        {/* Header */}
        <div className="mb-8 sm:mb-12 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row lg:items-baseline gap-2 lg:gap-4 mb-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black transition-all duration-300">
              Weekly Best Content
            </h2>
            <span className="text-sm sm:text-base lg:text-lg text-gray-600 font-medium">
              Periode 1-7 Oktober 2025
            </span>
          </div>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 transition-all duration-300">
            Lihat karya terbaik dari HPZ Crew minggu ini!
          </p>
        </div>

        {/* Desktop & Tablet View - Podium Layout */}
        <div className="hidden sm:block">
          <div className="flex justify-center items-end gap-4 lg:gap-8 max-w-6xl mx-auto">
            {contentData.map((content, index) => {
              const isCenter = index === 1;
              const cardHeight = isCenter
                ? "h-80 sm:h-96 lg:h-[500px]"
                : "h-64 sm:h-80 lg:h-[400px]";
              const rankSize = isCenter
                ? "text-4xl sm:text-6xl lg:text-8xl"
                : "text-3xl sm:text-4xl lg:text-6xl";

              return (
                <div
                  key={content.id}
                  className="relative flex-1 max-w-xs lg:max-w-sm group"
                >
                  {/* Rank Number */}
                  <div
                    className={`absolute -top-4 sm:-top-6 lg:-top-8 left-1/2 transform -translate-x-1/2 z-20 font-black ${rankSize} text-gray-800 transition-all duration-300 group-hover:scale-110`}
                  >
                    {content.isWinner ? (
                      <Crown className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 text-orange-500 fill-current" />
                    ) : (
                      content.rank
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`relative ${cardHeight} rounded-xl lg:rounded-2xl overflow-hidden shadow-lg lg:shadow-2xl border-2 lg:border-4 ${content.borderColor} bg-black group cursor-pointer transform hover:scale-105 transition-all duration-300 ease-in-out`}
                    onClick={() => handlePlayVideo(content.id)}
                  >
                    {/* Thumbnail or Video */}
                    {playingVideo === content.id ? (
                      <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        src={content.videoUrl}
                      />
                    ) : (
                      <>
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Play
                              className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-black ml-1"
                              fill="currentColor"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {/* Content Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 sm:p-4 lg:p-6 text-white">
                      {/* Platform Icon */}
                      <div className="absolute top-2 sm:top-3 lg:top-4 right-2 sm:right-3 lg:right-4">
                        <PlatformIcon platform={content.platform} />
                      </div>

                      {/* Username */}
                      <div className="mb-2 lg:mb-3">
                        <span className="text-xs sm:text-sm font-medium opacity-90">
                          {content.username}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold mb-2 lg:mb-3 leading-tight">
                        {content.title}
                      </h3>

                      {/* Date */}
                      <p className="text-xs sm:text-sm opacity-75">
                        {content.date}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile View - Stack Cards */}
        <div className="block sm:hidden space-y-4">
          {contentData
            .sort((a, b) => (a.isWinner ? -1 : b.isWinner ? 1 : 0)) // Winner first
            .map((content) => (
              <div
                key={`mobile-${content.id}`}
                className={`rounded-xl overflow-hidden shadow-lg border-2 ${content.borderColor} bg-black transform hover:scale-[1.02] transition-all duration-300`}
              >
                <div
                  className="relative h-48 cursor-pointer group"
                  onClick={() => handlePlayVideo(`mobile-${content.id}`)}
                >
                  {playingVideo === `mobile-${content.id}` ? (
                    <video
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      src={content.videoUrl}
                    />
                  ) : (
                    <>
                      <img
                        src={content.thumbnail}
                        alt={content.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                        <div className="w-14 h-14 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <Play
                            className="w-7 h-7 text-black ml-1"
                            fill="currentColor"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Platform Icon - Mobile */}
                  <div className="absolute top-3 right-3">
                    <PlatformIcon platform={content.platform} />
                  </div>
                </div>

                <div className="p-4 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-2xl text-gray-300">
                        {content.isWinner ? "👑" : `#${content.rank}`}
                      </span>
                      {content.isWinner && (
                        <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          WINNER
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-2 leading-tight">
                    {content.title}
                  </h3>
                  <div className="flex justify-between items-center text-sm">
                    <p className="opacity-75">{content.username}</p>
                    <p className="opacity-60 text-xs">{content.date}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Tablet Only - Alternative Grid Layout */}
        <div className="hidden sm:block md:hidden">
          <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
            {contentData
              .sort((a, b) => (a.isWinner ? -1 : b.isWinner ? 1 : 0))
              .map((content, index) => (
                <div
                  key={`tablet-${content.id}`}
                  className={`relative rounded-2xl overflow-hidden shadow-xl border-4 ${content.borderColor} bg-black group cursor-pointer transform hover:scale-105 transition-all duration-300`}
                  onClick={() => handlePlayVideo(`tablet-${content.id}`)}
                >
                  {/* Rank Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xl ${
                        content.isWinner
                          ? "bg-orange-500 text-white"
                          : "bg-white text-gray-800"
                      }`}
                    >
                      {content.isWinner ? (
                        <Crown className="w-6 h-6" />
                      ) : (
                        content.rank
                      )}
                    </div>
                  </div>

                  <div className="h-64">
                    {playingVideo === `tablet-${content.id}` ? (
                      <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        src={content.videoUrl}
                      />
                    ) : (
                      <>
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                          <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Play
                              className="w-8 h-8 text-black ml-1"
                              fill="currentColor"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 text-white">
                    <div className="absolute top-4 right-4">
                      <PlatformIcon platform={content.platform} />
                    </div>
                    <span className="text-sm font-medium opacity-90 block mb-2">
                      {content.username}
                    </span>
                    <h3 className="text-base font-bold mb-2 leading-tight">
                      {content.title}
                    </h3>
                    <p className="text-sm opacity-75">{content.date}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestPage;
