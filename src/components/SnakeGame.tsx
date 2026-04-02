import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, AlertTriangle } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const GAME_SPEED = 60; // Sped up

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  const snakeRef = useRef(snake);
  const gameOverRef = useRef(gameOver);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    directionRef.current = direction;
    snakeRef.current = snake;
    gameOverRef.current = gameOver;
    isPausedRef.current = isPaused;
  }, [direction, snake, gameOver, isPaused]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        if (gameOverRef.current) resetGame();
        else setIsPaused(prev => !prev);
        return;
      }

      if (gameOverRef.current || isPausedRef.current) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const moveSnake = () => {
      if (gameOverRef.current || isPausedRef.current) return;

      const currentSnake = [...snakeRef.current];
      const head = { ...currentSnake[0] };
      const currentDir = directionRef.current;

      head.x += currentDir.x;
      head.y += currentDir.y;

      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      if (currentSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      currentSnake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          setHighScore(h => Math.max(h, newScore));
          return newScore;
        });
        setFood(generateFood(currentSnake));
      } else {
        currentSnake.pop();
      }

      setSnake(currentSnake);
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [food, generateFood]);

  return (
    <div className="flex flex-col items-center font-digital">
      {/* Score Header */}
      <div className="flex items-center justify-between w-full max-w-md mb-6 px-6 py-4 bg-black border-2 border-fuchsia-500 shadow-[0_0_20px_rgba(217,70,239,0.3)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_10px_#0ff]" />
        <div className="flex flex-col">
          <span className="text-cyan-500 text-xl uppercase tracking-widest font-bold drop-shadow-[0_0_5px_#0ff]">DATA_MINED</span>
          <span className="text-6xl text-white drop-shadow-[0_0_15px_#0ff]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-fuchsia-500 text-xl uppercase tracking-widest font-bold flex items-center gap-2 drop-shadow-[0_0_5px_#f0f]">
            <Trophy size={20} className="text-cyan-400 drop-shadow-[0_0_8px_#0ff]" /> PEAK_DATA
          </span>
          <span className="text-5xl text-white drop-shadow-[0_0_15px_#f0f]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative p-3 bg-black border-4 border-cyan-500 shadow-[0_0_30px_rgba(0,255,255,0.4)]">
        <div 
          className="grid bg-[#050505] overflow-hidden"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(85vw, 400px)',
            height: 'min(85vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const snakeIndex = snake.findIndex(segment => segment.x === x && segment.y === y);
            const isSnakeHead = snakeIndex === 0;
            const isSnakeBody = snakeIndex > 0;
            const isFood = food.x === x && food.y === y;

            let cellContent = null;

            if (isSnakeHead) {
              cellContent = <div className="w-full h-full bg-white shadow-[0_0_20px_#0ff,0_0_40px_#0ff] z-10" />;
            } else if (isSnakeBody) {
              const intensity = Math.max(0.2, 1 - (snakeIndex / snake.length));
              cellContent = (
                <div 
                  className="w-full h-full bg-cyan-400 shadow-[0_0_15px_#0ff]" 
                  style={{ opacity: intensity, transform: `scale(${0.95 - (snakeIndex * 0.01)})` }}
                />
              );
            } else if (isFood) {
              cellContent = <div className="w-full h-full bg-fuchsia-500 shadow-[0_0_20px_#f0f,0_0_40px_#f0f] animate-pulse" style={{ transform: 'scale(0.8)' }} />;
            }

            return (
              <div 
                key={i} 
                className="w-full h-full border-[1px] border-cyan-900/30 flex items-center justify-center"
              >
                {cellContent}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/90 backdrop-blur-sm">
            <div className="text-center p-8 bg-[#050505] border-2 border-fuchsia-500 shadow-[0_0_30px_rgba(217,70,239,0.6)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-rose-500 shadow-[0_0_15px_#f43f5e]" />
              <AlertTriangle size={64} className={`mx-auto mb-4 ${gameOver ? 'text-rose-500 drop-shadow-[0_0_20px_#f43f5e] animate-pulse' : 'text-cyan-400 drop-shadow-[0_0_20px_#0ff]'}`} />
              <h2 
                className={`text-6xl font-glitch tracking-widest mb-4 glitch ${gameOver ? 'text-rose-500 drop-shadow-[0_0_20px_#f43f5e]' : 'text-cyan-400 drop-shadow-[0_0_20px_#0ff]'}`}
                data-text={gameOver ? 'FATAL_ERR' : 'SYS.PAUSE'}
              >
                {gameOver ? 'FATAL_ERR' : 'SYS.PAUSE'}
              </h2>
              <p className="text-white text-2xl mb-8 tracking-widest drop-shadow-[0_0_5px_#fff]">
                {gameOver ? `> DATA_LOST: ${score}` : '> AWAITING_INPUT'}
              </p>
              
              {gameOver && (
                <button 
                  onClick={resetGame}
                  className="flex items-center justify-center gap-3 w-full py-4 px-8 bg-rose-500/10 hover:bg-rose-500/30 text-rose-400 border-2 border-rose-500 font-bold text-2xl tracking-widest transition-all hover:shadow-[0_0_25px_#f43f5e] group"
                >
                  <RotateCcw size={28} className="group-hover:animate-spin" />
                  REBOOT_SEQ
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Controls Hint */}
      <div className="mt-8 text-cyan-500 text-xl flex gap-8 drop-shadow-[0_0_5px_#0ff]">
        <span>&gt; [W,A,S,D] : NAVIGATE</span>
        <span>&gt; [SPACE] : HALT</span>
      </div>
    </div>
  );
}
