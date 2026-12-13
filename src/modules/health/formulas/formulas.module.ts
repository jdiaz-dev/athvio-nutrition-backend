import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from 'src/modules/auth/auth/auth.module';
import { SharedModule } from 'src/shared/shared.module';
import { Formula, FormulaSchema } from 'src/modules/health/formulas/infrastructure/out/formula.schema';
import { FormulasPersistenceService } from 'src/modules/health/formulas/infrastructure/out/formulas-persistence.service';
import { BodyMassIndexPersistenceService } from 'src/modules/health/formulas/infrastructure/out/body-mass-index-persistence.service';
import { FormulasResolver } from 'src/modules/health/formulas/infrastructure/in/formulas.resolver';
import { FormulasManagerService } from 'src/modules/health/formulas/application/formulas-manager.service';
import { BodyMassIndexManagerService } from 'src/modules/health/formulas/application/body-mass-index-manager.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Formula.name, schema: FormulaSchema }]), SharedModule, AuthModule],
  providers: [
    FormulasPersistenceService,
    BodyMassIndexPersistenceService,
    FormulasManagerService,
    BodyMassIndexManagerService,
    FormulasResolver,
  ],
})
export class FormulasModule {}
