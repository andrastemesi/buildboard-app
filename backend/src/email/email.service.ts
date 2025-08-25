import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST', 'smtp.gmail.com'),
      port: this.configService.get<number>('SMTP_PORT', 587),
      secure: false,
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendVerificationEmail(email: string, userId: number, createdAt: Date): Promise<void> {
    const createdAtUnix = Math.floor(createdAt.getTime() / 1000);
    const lastFourDigits = createdAtUnix.toString().slice(-4);
    const verificationUrl = `${this.configService.get<string>('BACKEND_URL', 'http://localhost:3000')}/auth/verify/${encodeURIComponent(email)}/${lastFourDigits}`;
    
    const mailOptions = {
      from: this.configService.get<string>('SMTP_FROM', 'Keebuilder <noreply@keebuilder.com>'),
      replyTo: 'support@keebuilder.com',
      to: email,
      subject: 'Verify your account',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Welcome to Keebuilder!</h1>
          <p>Thanks for joining our community of keyboard enthusiasts.</p>
          <p>Click the button below to verify your email address:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Verify Email
            </a>
          </div>
          <p style="color: #666; font-size: 14px;">
            If the button doesn't work, you can also click <a href="${verificationUrl}" style="color: #007bff; text-decoration: underline;">this link</a>.
          </p>
          <p style="color: #666; font-size: 12px; margin-top: 40px;">
            This email was sent to ${email}. If you didn't create an account, you can safely ignore this email.
          </p>
        </div>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}