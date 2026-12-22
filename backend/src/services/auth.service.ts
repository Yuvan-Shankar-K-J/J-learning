import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import * as crypto from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from './prisma.service';
import {
  LoginDto,
  CreateLearnerDto,
  UpdateUserStatusDto,
} from '../DTO/auth.dto';

export type UserRole = 'ORGANIZER' | 'LEARNER';

interface LocalUserRecord {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  passwordHash: string;
  createdAt: string;
}

@Injectable()
export class AuthService {
  private readonly localStorePath = path.resolve(
    process.cwd(),
    'prisma/.local-users.json',
  );

  constructor(private readonly prisma: PrismaService) {}

  private getOrganizerConfig() {
    return {
      username: process.env.ORGANIZER_USERNAME || 'arthurstarshine',
      password: process.env.ORGANIZER_PASSWORD || 'arthurstarshine',
    };
  }

  private hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  private verifyPassword(password: string, storedHash: string): boolean {
    const [salt, keyHex] = storedHash.split(':');
    if (!salt || !keyHex) return false;
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derivedBuf = crypto.scryptSync(password, salt, 64);
    if (keyBuf.length !== derivedBuf.length) return false;
    return crypto.timingSafeEqual(keyBuf, derivedBuf);
  }

  private readLocalUsers(): LocalUserRecord[] {
    try {
      if (!fs.existsSync(this.localStorePath)) return [];
      const raw = fs.readFileSync(this.localStorePath, 'utf-8');
      const parsed = JSON.parse(raw) as LocalUserRecord[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeLocalUsers(users: LocalUserRecord[]) {
    const dir = path.dirname(this.localStorePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(this.localStorePath, JSON.stringify(users, null, 2));
  }

  private hasDb(): boolean {
    return Boolean(process.env.DATABASE_URL);
  }

  async login(dto: LoginDto) {
    const organizer = this.getOrganizerConfig();
    if (
      dto.username === organizer.username &&
      dto.password === organizer.password
    ) {
      return {
        id: organizer.username,
        username: organizer.username,
        name: organizer.username,
        email: `${organizer.username}@jlearning.local`,
        role: 'ORGANIZER' as UserRole,
      };
    }

    if (this.hasDb()) {
      const user = await this.prisma.user.findUnique({
        where: { username: dto.username },
      });
      if (
        !user ||
        !user.isActive ||
        !user.passwordHash ||
        !this.verifyPassword(dto.password, user.passwordHash)
      ) {
        throw new UnauthorizedException('Invalid username or password');
      }
      return {
        id: user.id,
        username: user.username,
        name: user.name || user.username,
        email: user.email || `${user.username}@jlearning.local`,
        role: (user.role as UserRole) || 'LEARNER',
      };
    }

    const localUsers = this.readLocalUsers();
    const found = localUsers.find((u) => u.username === dto.username);
    if (
      !found ||
      !found.isActive ||
      !this.verifyPassword(dto.password, found.passwordHash)
    ) {
      throw new UnauthorizedException('Invalid username or password');
    }

    return {
      id: found.id,
      username: found.username,
      name: found.name,
      email: found.email,
      role: found.role,
    };
  }

  async listLearners() {
    if (this.hasDb()) {
      const users = await this.prisma.user.findMany({
        where: { role: 'LEARNER' },
        include: { progress: true },
        orderBy: { createdAt: 'desc' },
      });
      return {
        items: users.map((u) => ({
          id: u.id,
          username: u.username,
          name: u.name || u.username,
          email: u.email || `${u.username}@jlearning.local`,
          role: u.role,
          isActive: u.isActive,
          totalXP: u.progress?.totalXP ?? 0,
          completedReviews: u.progress?.completedReviews ?? 0,
          streakCount: u.progress?.streakCount ?? 0,
          createdAt: u.createdAt,
        })),
      };
    }

    const users = this.readLocalUsers().filter((u) => u.role === 'LEARNER');
    return {
      items: users.map((u) => ({
        id: u.id,
        username: u.username,
        name: u.name,
        email: u.email,
        role: u.role,
        isActive: u.isActive,
        totalXP: 0,
        completedReviews: 0,
        streakCount: 0,
        createdAt: u.createdAt,
      })),
    };
  }

  async createLearner(dto: CreateLearnerDto) {
    const organizer = this.getOrganizerConfig();
    if (dto.username.toLowerCase() === organizer.username.toLowerCase()) {
      throw new BadRequestException(
        'Cannot create a learner with the organizer username',
      );
    }

    const passwordHash = this.hashPassword(dto.password);
    const email =
      dto.email && dto.email.length > 0
        ? dto.email
        : `${dto.username}@jlearning.local`;

    if (this.hasDb()) {
      const existing = await this.prisma.user.findUnique({
        where: { username: dto.username },
      });
      if (existing) {
        throw new ConflictException(
          `Username '${dto.username}' already exists`,
        );
      }

      const created = await this.prisma.user.create({
        data: {
          username: dto.username,
          name: dto.name,
          email,
          role: 'LEARNER',
          isActive: true,
          passwordHash,
          progress: { create: {} },
        },
      });
      return {
        id: created.id,
        username: created.username,
        name: created.name,
        email: created.email,
        role: created.role,
        isActive: created.isActive,
        createdAt: created.createdAt,
      };
    }

    const users = this.readLocalUsers();
    if (users.some((u) => u.username === dto.username)) {
      throw new ConflictException(`Username '${dto.username}' already exists`);
    }

    const newRecord: LocalUserRecord = {
      id: `learner_${crypto.randomBytes(6).toString('hex')}`,
      username: dto.username,
      name: dto.name,
      email,
      role: 'LEARNER',
      isActive: true,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    users.unshift(newRecord);
    this.writeLocalUsers(users);

    return {
      id: newRecord.id,
      username: newRecord.username,
      name: newRecord.name,
      email: newRecord.email,
      role: newRecord.role,
      isActive: newRecord.isActive,
      createdAt: newRecord.createdAt,
    };
  }

  async updateLearnerStatus(id: string, dto: UpdateUserStatusDto) {
    if (this.hasDb()) {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing || existing.role !== 'LEARNER') {
        throw new NotFoundException('Learner not found');
      }
      const updated = await this.prisma.user.update({
        where: { id },
        data: { isActive: dto.isActive },
      });
      return { id: updated.id, isActive: updated.isActive };
    }

    const users = this.readLocalUsers();
    const idx = users.findIndex((u) => u.id === id && u.role === 'LEARNER');
    if (idx === -1) {
      throw new NotFoundException('Learner not found');
    }
    users[idx].isActive = dto.isActive;
    this.writeLocalUsers(users);
    return { id: users[idx].id, isActive: users[idx].isActive };
  }

  async deleteLearner(id: string) {
    if (this.hasDb()) {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing || existing.role !== 'LEARNER') {
        throw new NotFoundException('Learner not found');
      }
      await this.prisma.user.delete({ where: { id } });
      return { deleted: true, id };
    }

    const users = this.readLocalUsers();
    const next = users.filter((u) => !(u.id === id && u.role === 'LEARNER'));
    if (next.length === users.length) {
      throw new NotFoundException('Learner not found');
    }
    this.writeLocalUsers(next);
    return { deleted: true, id };
  }
}
