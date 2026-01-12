import type { Game } from "../repositories/types/types.js";

export class StartGame{

  execute(level: 'easy' | 'medium' | 'hard'): Game {
    const attempts = { easy: 10, medium: 5, hard: 3}
  
    return {
    secretNumber: Math.floor(Math.random() * 100) - 1,
    attempts: attempts[level],
    level

  }
 }
  
}


