import { Module } from '@nestjs/common';
import { DiseasesPersistenceService } from 'src/modules/program-generator/diseases/infrastructure/out/diseases-persistence.service';
import { DiseasesResolver } from 'src/modules/program-generator/diseases/infrastructure/in/diseases.resolver';
import { AuthModule } from 'src/modules/auth/auth/auth.module';
import { DiseasesManagerService } from 'src/modules/program-generator/diseases/application/diseases-manager.service';

@Module({
  imports: [AuthModule],
  providers: [DiseasesResolver, DiseasesManagerService, DiseasesPersistenceService],
  exports: [DiseasesManagerService],
})
export class DiseasesModule {}
