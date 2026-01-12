export interface Game {
  secretNumber: number;
  attempts: number;
  level: 'easy' | 'medium' | 'hard';
}