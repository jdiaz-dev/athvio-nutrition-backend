import { BadRequestException, Injectable } from '@nestjs/common';
import { TerrainAssessmentDocument } from 'src/modules/health/terrain-assessment/infrastructure/out/terrain-assesment.schema';
import { TerrainAssessmentPersistence } from 'src/modules/health/terrain-assessment/infrastructure/out/terrain-persistence.service';
import { ErrorTerrainAssessment } from 'src/modules/health/terrain-assessment/domain/terrain-assessment-errors.enum';

@Injectable()
export class TerrainAssessmentManager {
  constructor(private readonly btap: TerrainAssessmentPersistence) {}

  async getAssessment(): Promise<TerrainAssessmentDocument> {
    const assessment = await this.btap.findAssessment();
    if (!assessment) throw new BadRequestException(ErrorTerrainAssessment.BIOLOGICAL_ASSESSMENT_NOT_FOUND);
    return assessment;
  }
}
