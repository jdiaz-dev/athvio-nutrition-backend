import { Module } from '@nestjs/common';
import { AuthModule } from 'src/modules/auth/auth/auth.module';
import { DiseaseCausesPersistenceService } from 'src/modules/program-generator/disease-causes/infrastructure/out/disease-cause-persistence.service';
import { DiseaseCausesResolver } from 'src/modules/program-generator/disease-causes/infrastructure/in/disease-causes.resolver';
import { DiseaseCausesManagerService } from 'src/modules/program-generator/disease-causes/application/disease-causes-manager.service';

@Module({
  imports: [AuthModule],
  providers: [DiseaseCausesResolver, DiseaseCausesManagerService, DiseaseCausesPersistenceService],
  exports: [DiseaseCausesManagerService],
})
export class DiseaseCausesModule {}
