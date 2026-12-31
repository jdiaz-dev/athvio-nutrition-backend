import { randomUUIDv7 } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { CreatePatientPlanDto } from 'src/modules/patients/patient-plans/infrastructure/in/web/dtos/plan/create-patient-plan.dto';
import { PatientPlan } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plan.schema';
import { PatientPlanPartial } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plan.type';
import { PatientPlansPersistenceService } from 'src/modules/patients/patient-plans/infrastructure/out/patient-plans-persistence.service';
import { GetPatientManagerService } from 'src/modules/patients/patients/application/get-patient-manager.service';
import { Meal } from 'src/shared/infrastructure/database/schemas/meal-plan';
import { MealImagesManagerService } from 'src/shared/application/meal-images-manager.service';

@Injectable()
export class CreatePatientPlanManagerService {
  constructor(
    private gps: GetPatientManagerService,
    private cpps: PatientPlansPersistenceService,
    private readonly mims: MealImagesManagerService,
  ) {}

  async createPatientPlan({ patient, professional, meals, ...rest }: CreatePatientPlanDto): Promise<PatientPlan> {
    await this.gps.getPatient(patient, professional);

    const imageMealsProcessed = await this.mims.processImageMeals(meals);
    const patientPlan = await this.cpps.createPatientPlan({
      uuid: randomUUIDv7(),
      patient,
      ...rest,
      meals: imageMealsProcessed as Meal[],
    });
    return patientPlan;
  }
  async createManyPatientPlan(dto: PatientPlanPartial[]): Promise<PatientPlan[]> {
    const patientPlans = await this.cpps.createManyPatientPlan(
      dto.map(({ meals, ...restPlan }) => ({
        ...restPlan,
        meals: meals.map((meal) => ({ ...meal, uuid: randomUUIDv7() })),
        uuid: randomUUIDv7(),
      })),
    );
    return patientPlans;
  }
}
