import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUIDv7 } from 'node:crypto';
import { UpdateBiologicalTerrainAssessmentDto } from 'src/modules/patients/biological-terrain-assessment/infrastructure/in/dtos/update-biological-terrain-assessment.dto';
import { BiologicalTerrainAssessment } from 'src/modules/patients/biological-terrain-assessment/infrastructure/out/biological-terrain-assesment.schema';
import { BiologicalTerrainAssessmentPersistence } from 'src/modules/patients/biological-terrain-assessment/infrastructure/out/biological-terrain-assessment-persistence.service';
import { ErrorBiologicalTerrainAssessment } from 'src/modules/patients/biological-terrain-assessment/domain/biological-terrain-assessment-errors.enum';

@Injectable()
export class BiologicalTerrainAssessmentManager {
  constructor(private readonly btap: BiologicalTerrainAssessmentPersistence) {}

  async createBiologicalAssessment({
    generalObservations,
    functionalScreeningQuestions,
    ...rest
  }: Omit<BiologicalTerrainAssessment, '_id'>): Promise<BiologicalTerrainAssessment> {
    const assessment = await this.btap.createBiologicalTerrain({
      uuid: randomUUIDv7(),
      generalObservations: generalObservations.map((generalObservation) => ({ uuid: randomUUIDv7(), ...generalObservation })),
      functionalScreeningQuestions: functionalScreeningQuestions.map((functionalScreeningQuestion) => ({
        uuid: randomUUIDv7(),
        ...functionalScreeningQuestion,
      })),
      ...rest,
    });
    return assessment;
  }
  async getBiologicalAssessment(patient: string, selectors: Record<string, number>): Promise<BiologicalTerrainAssessment> {
    const assessment = await this.btap.getBiologicalTerrain(patient, selectors);
    if (!assessment) throw new BadRequestException(ErrorBiologicalTerrainAssessment.BIOLOGICAL_TERRAIN_ASSESSMENT_NOT_FOUND);
    return assessment;
  }
  async updateBiologicalTerrain(
    dto: UpdateBiologicalTerrainAssessmentDto,
    selectors: Record<string, number>,
  ): Promise<BiologicalTerrainAssessment | null> {
    const assessment = await this.btap.updateBiologicalTerrain(dto, selectors);
    if (!assessment) throw new BadRequestException(ErrorBiologicalTerrainAssessment.BIOLOGICAL_TERRAIN_ASSESSMENT_NOT_FOUND);

    return assessment;
  }
}
