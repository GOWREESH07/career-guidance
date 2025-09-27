import { Body, Controller, Delete, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { MilestonesService } from './milestones.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class MilestonesController {
  constructor(private milestones: MilestonesService) {}

  @Post('goals/:goalId/milestones')
  create(
    @CurrentUser() user: { sub: string },
    @Param('goalId') goalId: string,
    @Body() dto: CreateMilestoneDto,
  ) {
    return this.milestones.create(user.sub, goalId, dto);
  }

  @Patch('milestones/:id')
  update(@CurrentUser() user: { sub: string }, @Param('id') id: string, @Body() dto: UpdateMilestoneDto) {
    return this.milestones.update(user.sub, id, dto);
  }

  @Post('milestones/:id/complete')
  complete(@CurrentUser() user: { sub: string }, @Param('id') id: string) {
    return this.milestones.complete(user.sub, id);
  }

  @Delete('milestones/:id')
  remove(@CurrentUser() user: { sub: string }, @Param('id') id: string) {
    return this.milestones.remove(user.sub, id);
  }
}
