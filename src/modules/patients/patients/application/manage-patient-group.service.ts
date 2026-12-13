import { Injectable } from '@nestjs/common';
import { Patient } from 'src/modules/patients/patients/infrastructure/out/patient.schema';
import { ManagePatientGroupDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/manage-patient-group.dto';
import { PatientGroupsPersistenceService } from 'src/modules/professionals/patient-groups/infrastructure/out/patient-groups-persistence.service';
import { PatientManagerService } from 'src/modules/patients/patients/application/patient-manager.service';
import { ProfessionalsManagementService } from 'src/modules/professionals/professionals/application/professionals-management.service';

@Injectable()
export class ManagePatientGroupService {
  constructor(
    private cgps: PatientGroupsPersistenceService,
    private pms: PatientManagerService,
    private prms: ProfessionalsManagementService,
  ) {}

  async managePatientGroup(dto: ManagePatientGroupDto): Promise<Patient> {
    await this.prms.getProfessionalByUuid(dto.professional, { _id: 1 });
    await this.cgps.getPatientGroup(dto.professional, dto.patientGroup);
    const patient = await this.pms.updatePatientGroup(dto);
    return patient;
  }
}
