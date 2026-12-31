import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUIDv7 } from 'node:crypto';
import { AddProgramPlanDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/plan/add-program-plan.dto';
import { DeleteProgramPlanDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/plan/delete-program-plan.dto';
import { DuplicateProgramPlanDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/plan/duplicate-program-plan.dto';
import { UpdatePlanAssignedWeekDayDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/plan/update-plan-assigned-week-day.dto';
import { PlansPersistenceService } from 'src/modules/professionals/programs/infrastructure/out/plans-persistence.service';
import { Program } from 'src/modules/professionals/programs/infrastructure/out/program.schema';
import { ProgramManagerService } from 'src/modules/professionals/programs/application/program-manager.service';
import { MealImagesManagerService } from 'src/shared/application/meal-images-manager.service';
import { ErrorProgramEnum } from 'src/modules/professionals/programs/domain/program-errors.enum';

@Injectable()
export class ProgramPlanManagerService {
  constructor(
    private readonly pms: ProgramManagerService,
    private readonly pps: PlansPersistenceService,
    private readonly mims: MealImagesManagerService,
  ) {}

  async addProgramPlan(
    { professional, program, planBody }: AddProgramPlanDto,
    selectors: Record<string, number>,
  ): Promise<Program> {
    const { meals, ...rest } = planBody;
    const imageMealsProcessed = await this.mims.processImageMeals(meals);

    const _program = await this.pps.addProgramPlanWithMeals(
      {
        professional,
        program,
        planBody: {
          uuid: randomUUIDv7(),
          ...rest,
          meals: imageMealsProcessed,
        },
      },
      selectors,
    );
    if (_program == null) throw new BadRequestException(ErrorProgramEnum.PROGRAM_NOT_FOUND);

    return _program;
  }
  async duplicateProgramPlan(
    { professional, program, plan, day, week }: DuplicateProgramPlanDto,
    selectors: Record<string, number>,
  ): Promise<Program> {
    const _program = await this.pms.getProgram({ professional, program, plan }, { plans: 1, name: 1, description: 1 });

    for (let x = 0; x < _program.plans[0].meals.length; x++) {
      delete _program.plans[0].meals[x]._id;
      delete _program.plans[0].meals[x].updatedAt;
    }
    const baseProgramPlan = _program.plans[0];
    const programUpdated = await this.pps.addProgramPlanWithMeals(
      {
        professional,
        program,
        planBody: {
          uuid: randomUUIDv7(),
          day,
          week,
          title: baseProgramPlan.title,
          meals: baseProgramPlan.meals,
          planDetail: { isDuplicate: true, source: plan },
        },
      },
      selectors,
    );
    return programUpdated;
  }
  async updatePlanAssignedWeekDay(dto: UpdatePlanAssignedWeekDayDto, selectors: Record<string, number>): Promise<Program> {
    const programRes = await this.pps.updatePlanAssignedWeekDay(dto, selectors);
    if (programRes == null) throw new BadRequestException(ErrorProgramEnum.PROGRAM_NOT_FOUND);

    return programRes;
  }
  async deleteProgramPlan(dto: DeleteProgramPlanDto, selectors: string[]): Promise<Program> {
    const programRes = await this.pps.deleteProgramPlan(dto, selectors);
    if (programRes == null) throw new BadRequestException(ErrorProgramEnum.PROGRAM_NOT_FOUND);

    return programRes;
  }
}
