import { randomUUIDv7 } from 'node:crypto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ManagePatientGroupDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/manage-patient-group.dto';
import { ManagePatientStateDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/manage-patient-state.dto';
import { Patient } from 'src/modules/patients/patients/infrastructure/out/patient.schema';
import { CreatePatient, UpdatePatientState } from 'src/modules/patients/patients/helpers/patient.types';
import { PatientsPersistenceService } from 'src/modules/patients/patients/infrastructure/out/patients-persistence.service';
import { ErrorPatientsEnum } from 'src/modules/patients/patients/domain/patient-errors.enum';
import { UpdatePatientWebDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/update-patient.dto';

@Injectable()
export class PatientManagerService {
  constructor(private pps: PatientsPersistenceService) {}

  async createPatient(createPatient: CreatePatient): Promise<Patient> {
    const patient = await this.pps.createPatient({ uuid: randomUUIDv7(), ...createPatient, isActive: true });

    return patient;
  }
  async getPatient(patient: string): Promise<Patient> {
    const patientRes = await this.pps.getPatientByUuid(patient);
    if (patientRes == null) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);

    return patientRes;
  }
  async updatePatientState(updatePatient: UpdatePatientState, selectors?: string[]): Promise<Patient> {
    const patient = await this.pps.updatePatientByUser(updatePatient, selectors);
    if (patient == null) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);

    return patient;
  }
  async updatePatientInfo(dto: UpdatePatientWebDto, selectors?: string[]): Promise<Patient> {
    const patient = await this.pps.updatePatientByUuid(dto, selectors);
    if (patient == null) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);

    return patient;
  }
  async updatePatientGroup(dto: ManagePatientGroupDto): Promise<Patient> {
    const patient = await this.pps.updatePatientGroup(dto);
    if (patient == null) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);

    return patient;
  }
  async deleteManyPatientGroup(professional: string, patientGroup: string) {
    const patient = await this.pps.deleteManyPatientGroup({
      professional,
      patientGroup,
    });
    return patient;
  }
  async managePatientState(dto: ManagePatientStateDto, selectors: string[]): Promise<Patient> {
    const patient = await this.pps.managePatientState(dto, selectors);
    if (patient == null) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);

    return patient;
  }
}
