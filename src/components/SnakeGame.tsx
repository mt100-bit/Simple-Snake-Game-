/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Activity, Zap, RotateCcw } from 'lucide-react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED } from '../constants';

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('synthsnake-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction !== 'DOWN') setNextDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
          if (direction !== 'UP') setNextDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction !== 'RIGHT') setNextDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
          if (direction !== 'LEFT') setNextDirection('RIGHT');
          break;
        case ' ':
          if (!isGameOver) setIsPaused(p => !p);
          else resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setDirection(nextDirection);
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (nextDirection) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - 2));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [isPaused, isGameOver, nextDirection, food, generateFood]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, speed);
    return () => clearInterval(gameLoop);
  }, [moveSnake, speed]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('synthsnake-highscore', score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Background with scanline effect (simulated)
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size); ctx.stroke();
    }

    // Draw snake (Braggart blocks)
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00f2ff' : '#00f2ff';
      ctx.globalAlpha = isHead ? 1 : Math.max(0.3, 1 - (i / snake.length));
      
      const x = segment.x * size;
      const y = segment.y * size;
      
      // Rectangular, raw edges
      ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
      
      if (isHead) {
        // Glitch tail ghost for head
        ctx.fillStyle = '#ff00ff';
        ctx.globalAlpha = 0.3;
        ctx.fillRect(x - 2, y, 4, size-4);
      }
    });

    // Draw food (Magenta Glitch)
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff00ff';
    const fx = food.x * size;
    const fy = food.y * size;
    ctx.fillRect(fx + 4, fy + 4, size - 8, size - 8);
    
    // Food flicker ghost
    if (Math.random() > 0.8) {
       ctx.strokeStyle = '#00f2ff';
       ctx.strokeRect(fx + 2, fy + 2, size - 4, size - 4);
    }

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 bg-void-black p-4 border-2 border-white/10 relative" id="snake-container">
      {/* HUD: Pixelated and Jarring */}
      <div className="w-full grid grid-cols-2 gap-4 mb-4">
        <div className="border border-white/10 p-3 bg-white/[0.02]">
          <div className="flex items-center gap-2 mb-1">
             <Target className="w-3 h-3 text-neon-cyan" />
             <span className="text-[8px] font-pixel text-white/40">SCORE_VAL</span>
          </div>
          <p className="text-xl font-bold font-mono text-neon-cyan leading-none">
            {score.toString().padStart(4, '0')}
          </p>
        </div>

        <div className="border border-white/10 p-3 bg-white/[0.02] text-right">
          <div className="flex items-center gap-2 mb-1 justify-end">
             <span className="text-[8px] font-pixel text-white/40">HI_SCORE</span>
             <Activity className="w-3 h-3 text-neon-magenta" />
          </div>
          <p className="text-xl font-bold font-mono text-neon-magenta leading-none">
            {highScore.toString().padStart(4, '0')}
          </p>
        </div>
      </div>

      {/* Simulation Screen */}
      <div className="relative border-4 border-white/5">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block grayscale-0 contrast-150 brightness-110"
        />
        
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-void-black/90 backdrop-blur-sm"
            >
              <div className="text-center p-6 border-2 border-dashed border-white/20">
                {isGameOver ? (
                  <>
                    <h2 className="text-2xl font-pixel text-neon-magenta mb-4 glitch-text" data-text="GAME OVER">GAME OVER</h2>
                    <p className="text-[10px] font-mono text-white/40 mb-8 uppercase tracking-widest">SIGNAL_LOST_REBOOT_REQUIRED</p>
                    <button
                      onClick={resetGame}
                      className="px-6 py-3 bg-neon-magenta text-white font-pixel text-[10px] hover:bg-white hover:text-black transition-colors flex items-center gap-4 mx-auto"
                    >
                      <RotateCcw className="w-4 h-4" />
                      REBOOT
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-pixel text-neon-cyan mb-8 tracking-tighter">DATA LOADING...</h2>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-8 py-4 bg-neon-cyan text-black font-pixel text-[12px] hover:bg-white shadow-[4px_4px_0_#ff00ff] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center gap-3"
                    >
                      <Zap className="w-5 h-5 fill-current" />
                      INITIALIZE
                    </button>
                    <div className="mt-8 text-[8px] font-pixel text-white/20 flex flex-col gap-2">
                       <span>[W,A,S,D] OR ARROWS TO STEER</span>
                       <span>[SPACE] TO INTERRUPT</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Machine Code */}
      <div className="w-full flex justify-between items-center mt-2 px-1">
         <div className="h-0.5 flex-1 bg-white/10" />
         <div className="px-4 text-[7px] font-mono text-white/20 tracking-[0.5em] font-bold uppercase">
           Simulation Status: {isPaused ? 'Standby' : 'Live'}
         </div>
         <div className="h-0.5 flex-1 bg-white/10" />
      </div>
    </div>
  );
};
