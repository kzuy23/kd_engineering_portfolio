"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";

const galleryImages = [
  { src: "/MEAM5160_Minigolf_portfolio/General_view.jpg", alt: "MiniGolf Platform with Aluminum Frame and Camera" },
  { src: "/MEAM5160_Minigolf_portfolio/Servo_linkage.jpg", alt: "Servo Linkage and Universal Joints" },
  { src: "/MEAM5160_Minigolf_portfolio/Camera_pov.jpg", alt: "Obstacle Detection and A* Path Planning View" },
  { src: "/MEAM5160_Minigolf_portfolio/Angle_mapping.png", alt: "Servo to Platform Angle Mapping" },
  { src: "/MEAM5160_Minigolf_portfolio/PCB_design.png", alt: "KiCad PCB Design" },
];

function DemoVideo({ src, title, caption }: { src: string; title: string; caption: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-xl p-6">
      <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
        {title}
      </h3>
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black group">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="metadata"
          className="w-full h-full cursor-pointer"
          onClick={(e) => {
            const video = e.currentTarget;
            if (video.paused) {
              video.play();
            } else {
              video.pause();
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => {
            const video = e.currentTarget;
            setProgress((video.currentTime / video.duration) * 100);
          }}
        >
          <source src={`${src}#t=0.1`} type="video/mp4" />
        </video>

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity">
            <div className="bg-black/50 rounded-full p-4">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        )}

        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 cursor-pointer"
          onClick={(e) => {
            const video = videoRef.current;
            if (video) {
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              video.currentTime = pos * video.duration;
            }
          }}
        >
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <p className="text-gray-400 text-sm mt-3 text-center">
        {caption}
      </p>
    </div>
  );
}

export default function MiniGolfProject() {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  return (
    <div className="min-h-screen w-full bg-[#030014] relative">

      {/* Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => router.push("/projects")}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all hover:scale-105 shadow-lg group"
        >
          <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold">Back to Projects</span>
        </button>
      </div>

      {/* Content */}
      <div className="pt-32 px-6 pb-12">
        <div className="max-w-7xl mx-auto">

          {/* Project Header */}
          <div className="mb-12 text-center">
            <span className="inline-block px-4 py-2 text-sm font-semibold bg-purple-500/20 text-purple-300 rounded-full mb-4">
              Robotics Project
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4">
              MiniGolf: Camera Guided Ball Control
            </h1>

            <p className="text-xl text-gray-400">
              Integrated Product Design | MEAM 5160 Fall 2026
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">

            {/* Left Column - Gallery & Videos */}
            <div className="space-y-6">

              {/* Photo Gallery */}
              <div
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-purple-500/30 bg-gray-900"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Main Image Display */}
                <div className="relative w-full h-full">
                  <Image
                    src={galleryImages[currentImageIndex].src}
                    alt={galleryImages[currentImageIndex].alt}
                    fill
                    className="object-contain p-4 transition-opacity duration-500"
                  />
                </div>

                {/* Thumbnail Navigation */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex gap-2 justify-center flex-wrap">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`relative w-16 h-12 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex
                            ? "border-cyan-400 scale-110"
                            : "border-gray-600 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pause Indicator */}
                {isHovered && (
                  <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-white text-sm">
                    Paused
                  </div>
                )}
              </div>

              {/* Demo Videos */}
              <DemoVideo
                src="/MEAM5160_Minigolf_portfolio/Demo_video.mp4"
                title="Hardware Demonstration"
                caption="Watch the platform roll the ball around the obstacles and into the hole"
              />

              <DemoVideo
                src="/MEAM5160_Minigolf_portfolio/Camera_demo.mp4"
                title="Vision and Path Planning"
                caption="Live camera view with detected obstacles, the A* path, and MPC status"
              />

              <DemoVideo
                src="/MEAM5160_Minigolf_portfolio/Cad_demo.mp4"
                title="CAD Mechanism Motion"
                caption="Servo linkage tilting the platform in the CAD assembly"
              />

              {/* MPC Simulation */}
              <div className="bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-xl p-6">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
                  MPC Simulation
                </h3>
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                  <iframe
                    src="https://drive.google.com/file/d/1WQ8K7jTC5lO9DsF9e2eMmlH3mEAXR7c4/preview"
                    className="w-full h-full"
                    allow="autoplay"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="text-gray-400 text-sm mt-3 text-center">
                  Interactive Python simulation of MPC steering the ball through a maze course
                </p>
              </div>

            </div>

            {/* Right Column - Description */}
            <div className="space-y-6">

              {/* Project Overview */}
              <div className="bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
                  Project Overview
                </h2>

                <p className="text-gray-300 leading-relaxed mb-4">
                  Designed and built a two axis tilting golf green that guides a ball around obstacles and into the hole on its own as the final project for MEAM 5160. A global shutter camera above the platform tracks the ball and detects obstacles of any shape. An A* planner finds a safe path, and a Model Predictive Controller running on a Radxa single board computer tilts the platform through two servos at 25 Hz.
                </p>

                <p className="text-gray-300 leading-relaxed mb-4">
                  The first prototype had the camera mounted on the moving platform, which caused vibration and noisy measurements. Our team rebuilt the frame from 2020 aluminum extrusions and moved the camera to a fixed mount about 450 mm above the base. An ESP32 microcontroller drives the servos and reads an IMU, and we also designed a custom PCB in KiCad to replace the hand wired perfboard.
                </p>

                <p className="text-gray-300 leading-relaxed">
                  My contributions included integrating and tuning the full software stack on the Radxa, from ball tracking and obstacle detection to the A* planner and MPC. I ran the hardware tests, calibrated the camera and servos, and analyzed the run logs to find problems such as a slightly domed plate and camera frame drops. I also developed the obstacle avoidance pipeline and the recovery behaviors that bring the ball back when tracking is lost.
                </p>
              </div>

              {/* Technical Skills */}
              <div className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border border-cyan-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
                  Technical Skills Developed
                </h2>

                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Model Predictive Control with OSQP, using system identification, delay compensation, and friction feed forward.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Computer vision in OpenCV with fisheye calibration, homography, and obstacle detection by background subtraction.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Kalman filter state estimation to track the ball position and velocity with outlier gating.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      A* path planning with a custom clearance cost and slow zones near obstacles.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Linkage kinematics for the servo to tilt mapping, verified with an IMU on the platform.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      ESP32 servo firmware over USB serial, Python on embedded Linux, and PCB design in KiCad.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Key Results */}
              <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/40 rounded-xl p-6">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-3">
                  Key Results
                </h3>

                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Reached the hole in 40 out of 40 runs with different obstacle placements, showing consistent performance.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Detected obstacles of any shape and color, such as L shaped blocks, boxes, and a phone, as long as they contrast with the green court.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Maintained 100 percent ball tracking during obstacle runs, with automatic recovery when the ball was lost near the walls.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Kept the ball at least 1.2 cm away from every obstacle while following paths with up to 10 corners.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1 text-xl">•</span>
                    <span className="leading-relaxed">
                      Verified the tilt mapping with an IMU, where measured platform angles matched 94 to 100 percent of the commanded angles.
                    </span>
                  </li>
                </ul>

              </div>

            </div>
          </div>

          {/* Technologies */}
          <div className="border-t border-purple-500/30 pt-8">
            <h3 className="text-xl font-bold text-white mb-4">
              Technologies Used
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Model Predictive Control",
                "OSQP",
                "OpenCV",
                "Kalman Filter",
                "A* Path Planning",
                "Python",
                "ESP32",
                "Radxa Cubie A7S",
                "KiCad",
                "IMU",
                "Servo Control",
                "2020 Aluminum Extrusion",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-500/30 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
