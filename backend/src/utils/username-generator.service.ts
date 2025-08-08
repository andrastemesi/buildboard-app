import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsernameGeneratorService {
  private readonly adjectives = [
    'Tactile', 'Linear', 'Clicky', 'Silent', 'Lubed', 'Smooth', 
    'Crisp', 'Sharp', 'Thocky', 'Creamy', 'Holy', 'Zealous',
    'Cherry', 'Gateron', 'Kailh', 'Custom', 'Modded', 'Alps',
    'Elite', 'Pro', 'RGB', 'Tuned', 'Gasket', 'Flex',
    'Clean', 'Swift', 'Quick', 'Zen'
  ];

  private readonly nouns = [
    'Switch', 'Keycap', 'PCB', 'Plate', 'Case', 'Stab', 
    'Mod', 'Build', 'Keeb', 'Board', 'Stem', 'Spring',
    'Artisan', 'Profile', 'Layout', 'Hotswap', 'Socket',
    'Builder', 'Lab', 'Studio', 'Forge', 'Master', 'Expert',
    'Core', 'Hub', 'Node', 'Circuit', 'Vibe', 'Flow'
  ];

  constructor(private prisma: PrismaService) {}

  /**
   * Generates a unique username by combining an adjective, noun, and random number
   * Format: AdjectiveNoun_123
   */
  async generateUniqueUsername(): Promise<string> {
    let attempts = 0;
    const maxAttempts = 50;

    while (attempts < maxAttempts) {
      const adjective = this.adjectives[Math.floor(Math.random() * this.adjectives.length)];
      const noun = this.nouns[Math.floor(Math.random() * this.nouns.length)];
      const randomNumber = Math.floor(Math.random() * 99) + 1;
      
      const username = `${adjective}${noun}_${randomNumber}`;

      // Check if username is available and valid
      if (await this.isUsernameAvailable(username)) {
        return username;
      }

      attempts++;
    }

    // Fallback to timestamp-based username if all attempts fail
    const timestamp = Date.now().toString().slice(-6);
    return `KeyboardBuilder_${timestamp}`;
  }

  /**
   * Validates if a username is available and meets requirements
   */
  async isUsernameAvailable(username: string): Promise<boolean> {
    if (!this.isValidUsername(username)) {
      return false;
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { username }
    });

    return !existingUser;
  }

  /**
   * Validates username format and requirements
   */
  private isValidUsername(username: string): boolean {
    const usernameRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,13}[a-zA-Z0-9])$/;
    return usernameRegex.test(username);
  }
}