"use client";

import { useState } from "react";
import Image from "next/image";

// Images matched 1:1 with yesMessages (same order)
const images = [
  "/assets/yes.jpeg",                                     // "Yes"
  "/assets/please.jpeg",                                  // "pleasee!"
  "/assets/buy%20you%20anything.jpeg",                   // "I will buy you anything"
  "/assets/ok%20i%20will%20do%20anything.jpeg",          // "ok I will do anything, please say yes"
  "/assets/one-ticki-picki-session.jpeg",                 // "ok fine one ticki picki session"
  "/assets/whole-day-ticki-picki.jpeg",                   // "ok whole day ticki picki session"
  "/assets/ticki-picki-session-anytime-everytime.jpeg",   // "ticki picki session any time everytime"
  "/assets/malaysia.jpeg",                                // "ticki picki session in malaysia"
  "/assets/Uzbekistan.png",                               // "ticki picki session in uzbekistan"
  "/assets/Turkey.png",                                   // "ticki picki alll day in turkey"
  "/assets/morocco.png",                                  // "ticki picki all day in morocco"
  "/assets/paris.png",                                    // "ticki picki all day in france"
  "/assets/train-europe.png",                             // "ticki picki all day while we take a train ride across europe"
  "/assets/greedy.png",                                   // "ok you got a bit greedy. Now I ticki picki you"
];

const yesMessages = [
  "Yes",
  "pleasee!",
  "I will buy you anything",
  "ok I will do anything, please say yes",
  "ok fine one ticki picki session",
  "ok whole day ticki picki session",
  "ticki picki session any time everytime",
  "ticki picki session in malaysia",
  "ticki picki session in uzbekistan",
  "ticki picki alll day in turkey",
  "ticki picki all day in morocco",
  "ticki picki all day in france",
  "ticki picki all day while we take a train ride across europe",
  "ok you got a bit greedy. Now I ticki picki you",
];

const CONFETTI_COLORS = [
  "#ec4899",
  "#f472b6",
  "#fbbf24",
  "#34d399",
  "#60a5fa",
  "#a78bfa",
];
const CONFETTI_COUNT = 80;

// Generated at module load to avoid calling Math.random during render
const CONFETTI_PIECES = Array.from({ length: CONFETTI_COUNT }).map((_, i) => ({
  id: i,
  left: Math.random() * 100,
  duration: 3 + Math.random() * 4,
  delay: Math.random() * 0.5,
  rotation: Math.random() * 360,
}));

export default function ValentineProposal() {
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesSize, setYesSize] = useState(1);
  const [noSize, setNoSize] = useState(1);
  const [showYesCelebration, setShowYesCelebration] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState("");

  const currentImageIndex = Math.min(noClickCount, images.length - 1);

  const handleNoClick = () => {
    if (noClickCount < yesMessages.length - 1) {
      setNoClickCount((prev) => prev + 1);
      setYesSize((prev) => Math.min(prev + 0.3, 2));
      setNoSize((prev) => Math.max(0.3, prev - 0.15));
    }
  };

  const handleYesClick = () => {
    setSelectedChoice(currentYesMessage);
    setShowYesCelebration(true);
  };

  const currentYesMessage =
    yesMessages[Math.min(noClickCount, yesMessages.length - 1)];

  const confettiPieces = CONFETTI_PIECES;

  if (showYesCelebration) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-br from-pink-200 via-rose-100 to-fuchsia-200 flex items-center justify-center">
        {/* Confetti */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confettiPieces.map(({ id, left, duration, delay, rotation }) => (
            <div
              key={id}
              className="absolute w-3 h-3 rounded-sm"
              style={{
                left: `${left}%`,
                top: "-20px",
                backgroundColor: CONFETTI_COLORS[id % CONFETTI_COLORS.length],
                animation: `confetti-fall ${duration}s ease-out forwards`,
                animationDelay: `${delay}s`,
                transform: `rotate(${rotation}deg)`,
              }}
            />
          ))}
        </div>

        {/* Hearts burst from center */}
        {["❤️", "💕", "💖", "💗", "💝"].map((heart, i) => (
          <div
            key={heart + i}
            className="absolute text-5xl md:text-6xl left-1/2 top-1/2"
            style={{
              animation: `heart-burst 1.5s ease-out ${i * 0.08}s forwards`,
            }}
          >
            {heart}
          </div>
        ))}

        {/* Main blowup message */}
        <div
          className="relative z-10 text-center px-8"
          style={{ animation: "blowup 0.6s ease-out" }}
        >
          <div
            className="inline-block px-12 py-8 rounded-3xl bg-white/90 backdrop-blur-sm border-4 border-pink-400 shadow-2xl"
            style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
          >
            <p className="text-3xl md:text-4xl font-bold text-pink-700 mb-2">
              &quot;{selectedChoice}&quot;
            </p>
            <p className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-600 bg-clip-text text-transparent drop-shadow-lg leading-tight">
              Great choice.
            </p>
            <p className="text-4xl md:text-6xl font-extrabold mt-4 bg-gradient-to-r from-fuchsia-600 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg leading-tight">
              You won&apos;t be disappointed!
            </p>
            <p className="text-3xl mt-6">💕❤️💖💗💝💓💞💘</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-between min-h-screen py-16 px-8">
      <h1 className="text-5xl font-bold text-center text-pink-600 mb-8">
        Will you be my valentine?
      </h1>

      <div className="w-[80vw] md:w-[20%] relative aspect-square">
        <Image
          src={images[currentImageIndex]}
          alt={`Image ${currentImageIndex + 1}`}
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="flex gap-8 items-end overflow-hidden w-full max-w-[100vw] justify-center flex-wrap px-4">
        <button
          onClick={handleYesClick}
          style={{
            transform: `scale(${yesSize})`,
            transition: "transform 0.3s ease",
            transformOrigin: "center center",
            maxWidth: `${90 / yesSize}vw`,
            maxHeight: `${50 / yesSize}vh`,
            fontSize: `clamp(10px, ${24 / yesSize}px, 24px)`,
          }}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg text-center overflow-hidden flex items-center justify-center"
        >
          <span className="block break-words max-w-full min-w-0 overflow-hidden leading-tight">
            {currentYesMessage}
          </span>
        </button>

        {noClickCount < yesMessages.length - 1 && (
          <button
            onClick={handleNoClick}
            style={{
              transform: `scale(${noSize})`,
              transition: "transform 0.3s ease",
            }}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg"
          >
            No
          </button>
        )}
      </div>
    </div>
  );
}
