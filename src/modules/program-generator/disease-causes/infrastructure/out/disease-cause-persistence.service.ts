import { Injectable } from '@nestjs/common';
import { DiseaseCause } from 'src/modules/program-generator/disease-causes/infrastructure/out/disease-cause.schema';
import { Neo4jService } from 'src/modules/program-generator/neo4j/neo4j.service';

@Injectable()
export class DiseaseCausesPersistenceService {
  constructor(private readonly neo4jService: Neo4jService) {}

  async getDiseaseCause(diseaseCause: string): Promise<DiseaseCause> {
    const ressultName = '_diseaseCause';

    const res = await this.neo4jService.read(
      `
        MATCH (dc:DiseaseCause) 
        WHERE dc.uuid = $diseaseCause AND dc.isActive = $isActive
        RETURN COLLECT(DISTINCT {
           uuid: dc.uuid,
           spanishName: dc.spanishName
        }) AS ${ressultName}
      `,
      { diseaseCause, isActive: true },
    );
    return res.records[0].get(ressultName)[0] as DiseaseCause;
  }
  async getDiseaseCauses(diseaseCauses: string[], diseases: string[]): Promise<DiseaseCause[]> {
    const ressultName = '_diseaseCause';
    const res = await this.neo4jService.read(
      `
        MATCH (dc:DiseaseCause)-[:HAS_RECOMMENDATION]->(r:Recommendation)
        WHERE dc.uuid IN $diseaseCauseIds AND dc.isActive = $isActive

        OPTIONAL MATCH (r)-[:HAS_RESTRICTION]->(di:Disease)
        WITH dc, r, COLLECT(DISTINCT
          CASE WHEN di IS NOT NULL THEN {
            spanishName: di.spanishName
          } ELSE NULL END
        ) AS restrictions, COLLECT(DISTINCT di.uuid) AS restrictionIds

        WHERE NONE(id IN restrictionIds WHERE id IN $excludedDiseasesIds)

        WITH dc, COLLECT(DISTINCT {
          uuid: r.uuid,
          spanishName: r.spanishName, 
          details: r.spanishDetails,
          restrictions: restrictions 
        }) AS recommendations

        WITH dc, COLLECT(DISTINCT {
          uuid: dc.uuid,
          spanishName: dc.spanishName, 
          recommendations: recommendations 
        }) AS _diseaseCause

        RETURN ${ressultName};
      `,
      { diseaseCauseIds: diseaseCauses, isActive: true, excludedDiseasesIds: diseases },
    );

    return res.records.map((item) => item.get(ressultName)[0]) as unknown as DiseaseCause[];
  }
  async getAllDiseaseCauses(): Promise<DiseaseCause[]> {
    const ressultName = '_allDiseaseCauses';
    const res = await this.neo4jService.read(
      `
        MATCH (dc:DiseaseCause {isActive: $isActive}) 
        RETURN COLLECT(DISTINCT {
           uuid: dc.uuid,
           spanishName: dc.spanishName
        }) AS ${ressultName}
      `,
      { isActive: true },
    );

    return res.records[0].get(ressultName) as DiseaseCause[];
  }
}
