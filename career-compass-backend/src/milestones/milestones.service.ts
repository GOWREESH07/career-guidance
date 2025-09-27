import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MilestonesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, goalId: string, data: { title: string; notes?: string; dueDate?: string }) {
    const goal = await this.prisma.careerGoal.findUnique({ where: { id: goalId } });
    if (!goal) throw new NotFoundException('Goal not found');
    if (goal.userId !== userId) throw new ForbiddenException();

    return this.prisma.milestone.create({
      data: {
        goalId,
        title: data.title,
        notes: data.notes,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      },
    });
  }

  async update(userId: string, id: string, data: any) {
    const ms = await this.prisma.milestone.findUnique({ where: { id } });
    if (!ms) throw new NotFoundException();
    const goal = await this.prisma.careerGoal.findUnique({ where: { id: ms.goalId } });
    if (!goal || goal.userId !== userId) throw new ForbiddenException();

    return this.prisma.milestone.update({
      where: { id },
      data: {
        title: data.title,
        notes: data.notes,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      },
    });
  }

  async complete(userId: string, id: string) {
    const ms = await this.prisma.milestone.findUnique({ where: { id } });
    if (!ms) throw new NotFoundException();
    const goal = await this.prisma.careerGoal.findUnique({ where: { id: ms.goalId } });
    if (!goal || goal.userId !== userId) throw new ForbiddenException();

    return this.prisma.milestone.update({
      where: { id },
      data: { completedAt: new Date() },
    });
  }

  async remove(userId: string, id: string) {
    const ms = await this.prisma.milestone.findUnique({ where: { id } });
    if (!ms) throw new NotFoundException();
    const goal = await this.prisma.careerGoal.findUnique({ where: { id: ms.goalId } });
    if (!goal || goal.userId !== userId) throw new ForbiddenException();

    await this.prisma.milestone.delete({ where: { id } });
    return { ok: true };
  }
}
