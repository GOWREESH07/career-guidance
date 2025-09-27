import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GoalsService {
  constructor(private prisma: PrismaService) {}

  async list(userId: string) {
    return this.prisma.careerGoal.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(userId: string, data: { title: string; description?: string; targetDate?: string; status?: any }) {
    return this.prisma.careerGoal.create({
      data: {
        userId,
        title: data.title,
        description: data.description,
        targetDate: data.targetDate ? new Date(data.targetDate) : undefined,
        status: data.status,
      },
    });
  }

  async get(userId: string, id: string) {
    const goal = await this.prisma.careerGoal.findUnique({ where: { id } });
    if (!goal) throw new NotFoundException();
    if (goal.userId !== userId) throw new ForbiddenException();
    return goal;
  }

  async update(userId: string, id: string, data: any) {
    const goal = await this.get(userId, id);
    return this.prisma.careerGoal.update({
      where: { id: goal.id },
      data: {
        title: data.title,
        description: data.description,
        targetDate: data.targetDate ? new Date(data.targetDate) : undefined,
        status: data.status,
      },
    });
  }

  async remove(userId: string, id: string) {
    const goal = await this.get(userId, id);
    await this.prisma.careerGoal.delete({ where: { id: goal.id } });
    return { ok: true };
  }
}
