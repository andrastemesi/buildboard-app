import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsernameGeneratorService {
  private readonly adjectives = [
    'Awesome', 'Cool', 'Epic', 'Swift', 'Mighty', 'Clever', 'Bright', 'Sharp',
    'Quick', 'Bold', 'Brave', 'Smart', 'Keen', 'Witty', 'Rapid', 'Stellar',
    'Dynamic', 'Vibrant', 'Cosmic', 'Elite', 'Prime', 'Ultra', 'Mega', 'Super'
  ];

  private readonly nouns = [
    'KeyboardBuilder', 'SwitchMaster', 'KeyCapCrafter', 'BuildArtist', 'MechWizard',
    'PCBGuru', 'CaseDesigner', 'TypeMaster', 'KeySmith', 'BuildExpert',
    'TechCrafter', 'DigitalArtist', 'KeyboardNinja', 'SwitchSage', 'BuildPro',
    'MechEnthusiast', 'KeyCrafter', 'TypeArtist', 'BuildMaster', 'SwitchCrafter'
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
      const randomNumber = Math.floor(Math.random() * 999) + 1;
      
      const username = `${adjective}${noun}_${randomNumber}`;

      // Check if username already exists
      const existingUser = await this.prisma.user.findUnique({
        where: { username }
      });

      if (!existingUser) {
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
    const usernameRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,28}[a-zA-Z0-9])$/;
    return usernameRegex.test(username);
  }
}