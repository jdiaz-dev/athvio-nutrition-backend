import { selectorExtractorForAggregation } from 'src/shared/helpers/graphql-helpers';
import { Args, Info, Mutation, Resolver } from '@nestjs/graphql';
import { GenerateNutritionalPlanDto } from 'src/modules/program-generator/program-generator/infrastructure/in/dtos/generate-nutritional-plan.dto';
import { GeneratorManagerService } from 'src/modules/program-generator/program-generator/application/generator-manager.service';
import { PatientPlan } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plan.schema';
import { GenerateNaturalProtocolDto } from 'src/modules/program-generator/program-generator/infrastructure/in/dtos/generate-natural-protocol.dto';
import { UseInterceptors } from '@nestjs/common';
import { GqlInterceptor } from 'src/shared/infrastructure/nestjs/interceptors/gql.interceptor';

@Resolver()
export class ProgramGeneratorResolver {
  constructor(private readonly gms: GeneratorManagerService) {}

  @Mutation(() => [PatientPlan])
  async generateNutritionalPlanForPatient(
    @Args('input') dto: GenerateNutritionalPlanDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<PatientPlan[]> {
    return await this.gms.generateNutritionalPlanForPatient(dto, selectors);
  }
  @UseInterceptors(GqlInterceptor)
  @Mutation(() => [PatientPlan])
  async generateNaturalProtocol(
    @Args('input') dto: GenerateNaturalProtocolDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<PatientPlan[]> {
    return await this.gms.generateNaturalProtocol(dto, selectors);
  }
}
