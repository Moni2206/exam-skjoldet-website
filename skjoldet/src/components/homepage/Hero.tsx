"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "./home.css";
import "../../pages/index.css";
const DURATION = 0.8;
const STAGGER = 0.02;

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: false,
    amount: 0.9,
  });

  return (
    <span
      ref={ref}
      className="relative inline-block overflow-hidden align-bottom"
    >
      <span className=" mb-2 invisible block" aria-hidden="true">
        {text}
      </span>

      <motion.span
        className="absolute inset-0 block bg-gradient-to-r from-[#4CC96A] from-20% to-[#E4FD82] to-60%  bg-clip-text text-transparent"
        initial={{ opacity: 0, y: "100%" }}
        animate={isInView ? { opacity: 1, y: "0%" } : { opacity: 0, y: "100%" }}
        transition={{
          duration: DURATION,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function FraxisBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const SQUARE_SIZE = 6;
    const SPACING = 3;
    const gridStep = SQUARE_SIZE + SPACING;

    let timeFactor = 0;
    let animationFrameId: number;

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
      return t * t * (3 - 2 * t);
    };

    const drawDigitalGrid = () => {
      const backgroundGradient = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height,
      );

      backgroundGradient.addColorStop(0, "#020604");
      backgroundGradient.addColorStop(0.9, "#020604");
      backgroundGradient.addColorStop(0.98, "#2f5233");
      backgroundGradient.addColorStop(1, "#2f5233");

      ctx.fillStyle = backgroundGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const safeZoneRadius = 220;
      const transitionWidth = 350;

      const glowTopRight = ctx.createRadialGradient(
        canvas.width * 0.95,
        canvas.height * 0.05,
        0,
        canvas.width * 0.8,
        canvas.height * 0.05,
        canvas.width * 0.45,
      );

      glowTopRight.addColorStop(0, "rgba(46, 160, 96, 0.35)");
      glowTopRight.addColorStop(1, "rgba(31, 137, 64, 0)");

      ctx.fillStyle = glowTopRight;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const glowBottomRight = ctx.createRadialGradient(
        canvas.width * 0.95,
        canvas.height * 0.05,
        0,
        canvas.width * 0.95,
        canvas.height * 0.05,
        canvas.width * 0.45,
      );

      glowBottomRight.addColorStop(0, "rgba(20, 90, 56, 0.55)");
      glowBottomRight.addColorStop(1, "rgba(20, 90, 56, 0)");

      ctx.fillStyle = glowBottomRight;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let x = 0; x < canvas.width; x += gridStep) {
        for (let y = 0; y < canvas.height; y += gridStep) {
          const dx = x - centerX;
          const dy = y - centerY;
          const distanceFromCenter = Math.sqrt(dx * dx + dy * dy);

          const edgeFade = smoothstep(
            safeZoneRadius,
            safeZoneRadius + transitionWidth,
            distanceFromCenter,
          );

          const bottomFade = smoothstep(
            canvas.height * 0.98,
            canvas.height * 0.9,
            y,
          );

          if (edgeFade <= 0.01 || bottomFade <= 0.01) continue;

          const cornerWeight =
            smoothstep(canvas.width * 0.7, 0, x) *
            smoothstep(canvas.height * 0.7, 0, y);

          const wave = Math.sin(x * 0.005 + y * 0.005 + timeFactor) * 0.5 + 0.5;

          const alpha =
            wave * edgeFade * bottomFade * (0.15 + cornerWeight * 0.5);

          if (alpha > 0.01) {
            ctx.fillStyle = `rgba(116, 224, 128, ${alpha})`;
            ctx.fillRect(x, y, SQUARE_SIZE, SQUARE_SIZE);
          }
        }
      }

      timeFactor += 0.02;
      animationFrameId = requestAnimationFrame(drawDigitalGrid);
    };

    drawDigitalGrid();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fraxis-container">
      <canvas ref={canvasRef} className="fraxis-canvas" />

      <div className="flex flex-col fraxis-text-box  md:leading-[1.1] justify-center  leading-tight">
        <h1 className="font-extrabold md:mb-[12rem]">
          <span className="block ">
            <AnimatedText text="Stopping fraud before " />
          </span>
          <span className="block ">
            <AnimatedText text="money moves" />
          </span>
        </h1>
      </div>
    </div>
  );
}
