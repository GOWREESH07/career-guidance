import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, avatarUrl: true, bio: true, createdAt: true },
    });
    if (!user) throw new NotFoundException();
    return user;
  }

  async update(userId: string, data: { name?: string; avatarUrl?: string; bio?: string }) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: { id: true, email: true, name: true, avatarUrl: true, bio: true, createdAt: true },
    });
  }
}
