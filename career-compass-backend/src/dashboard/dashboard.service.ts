import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async summary(userId: string) {
    const [totalGoals, completeGoals, milestonesDueSoon, totalMilestones] = await Promise.all([
      this.prisma.careerGoal.count({ where: { userId } }),
      this.prisma.careerGoal.count({ where: { userId, status: 'COMPLETE' } }),
      this.prisma.milestone.findMany({
        where: { goal: { userId }, completedAt: null },
        orderBy: { dueDate: 'asc' },
        take: 5,
      }),
      this.prisma.milestone.count({ where: { goal: { userId } } }),
    ]);

    const completedMilestones = await this.prisma.milestone.count({
      where: { goal: { userId }, NOT: { completedAt: null } },
    });

    const completionRate = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

    return {
      totalGoals,
      completeGoals,
      completionRate,
      nextMilestones: milestonesDueSoon,
    };
  }
}
