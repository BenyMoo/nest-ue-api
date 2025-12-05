import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as crypto from 'crypto'; // Simple hashing for demo, use bcrypt in production

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  private hashPassword(password: string): string {
    // Simple SHA256 for demo purposes as requested to keep it simple or use bcrypt if installed.
    // Since I didn't install bcrypt explicitly, I'll use crypto.
    return crypto.createHash('sha256').update(password).digest('hex');
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findOneByEmail(
      registerDto.email,
    );
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = this.hashPassword(registerDto.password);
    const newUser = await this.usersService.create({
      email: registerDto.email,
      passwordHash: hashedPassword,
      nickname: registerDto.nickname,
    });

    // TODO: Send verification email
    return {
      message: 'User registered successfully. Please verify your email.',
      userId: newUser.id,
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findOneByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const hashedPassword = this.hashPassword(loginDto.password);
    if (user.passwordHash !== hashedPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // TODO: Generate JWT
    return {
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
      },
    };
  }
}
