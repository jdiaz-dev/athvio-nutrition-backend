import { UseGuards } from '@nestjs/common';
import { Args, Info, Mutation, Resolver } from '@nestjs/graphql';
import { AddMealDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/meal/add-meal.dto';
import { DeleteMealDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/meal/delete-meal.dto';
import { UpdateMealDto } from 'src/modules/professionals/programs/infrastructure/in/web/dtos/meal/update-meal.dto';
import { Program } from 'src/modules/professionals/programs/infrastructure/out/program.schema';
import { AuthorizationGuard } from 'src/modules/auth/auth/infrastructure/in/web/guards/authorization.guard';
import { AuthorizationProfessionalGuard } from 'src/shared/infrastructure/nestjs/guards/authorization-professional.guard';
import { selectorExtractorForAggregation } from 'src/shared/helpers/graphql-helpers';
import { PlanMealsManagerService } from 'src/modules/professionals/programs/application/plan-meals-manager.service';

@Resolver()
@UseGuards(...[AuthorizationGuard, AuthorizationProfessionalGuard])
export class MealsResolver {
  constructor(private readonly pmms: PlanMealsManagerService) {}

  @Mutation(() => Program)
  createMeal(
    @Args('toAddInput') dto: AddMealDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<Program> {
    return this.pmms.addMeal(dto, selectors);
  }

  @Mutation(() => Program)
  async updateMeal(
    @Args('toUpdateInput') dto: UpdateMealDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<Program> {
    return this.pmms.updateMeal(dto, selectors);
  }

  @Mutation(() => Program)
  async deleteMeal(
    @Args('toDeleteInput') dto: DeleteMealDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<Program> {
    return this.pmms.deleteMeal(dto, selectors);
  }
}
