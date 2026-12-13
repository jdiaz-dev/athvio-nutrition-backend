import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PatientsModule } from 'src/modules/patients/patients/patients.module';
import { PatientGroupsManagementService } from 'src/modules/professionals/patient-groups/application/patient-groups-management.service';
import { ProfessionalsModule } from 'src/modules/professionals/professionals/professionals.module';
import { PatientGroupsResolver } from './infrastructure/in/patient-groups.resolver';
import { PatientGroup, PatientGroupSchema } from './infrastructure/out/patient-group.schema';
import { PatientGroupsPersistenceService } from './infrastructure/out/patient-groups-persistence.service';
import { AuthModule } from 'src/modules/auth/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PatientGroup.name, schema: PatientGroupSchema }]),
    forwardRef(() => AuthModule),
    forwardRef(() => PatientsModule),
    forwardRef(() => ProfessionalsModule),
  ],
  providers: [PatientGroupsResolver, ...[PatientGroupsPersistenceService, PatientGroupsManagementService]],
  exports: [PatientGroupsPersistenceService],
})
export class PatientGroupsModule {}
