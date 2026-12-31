import { UseGuards } from '@nestjs/common';
import { Args, Info, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GetPatientsDto, GetPatientsResponse } from 'src/modules/patients/patients/infrastructure/in/web/dtos/get-patients.dto';
import { Patient } from 'src/modules/patients/patients/infrastructure/out/patient.schema';
import { ManagePatientGroupDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/manage-patient-group.dto';
import { ManagePatientGroupService } from 'src/modules/patients/patients/application/manage-patient-group.service';
import { AuthorizationGuard } from 'src/modules/auth/auth/infrastructure/in/web/guards/authorization.guard';
import { AuthorizationProfessionalGuard } from 'src/shared/infrastructure/nestjs/guards/authorization-professional.guard';
import { selectorExtractor, selectorExtractorForAggregation } from 'src/shared/helpers/graphql-helpers';
import { ManagePatientStateDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/manage-patient-state.dto';
import {
  GetPatientForWebDto,
  GetPatientForWebResponse,
} from 'src/modules/patients/patients/infrastructure/in/web/dtos/get-patient.dto';
import { GetPatientManagerService } from 'src/modules/patients/patients/application/get-patient-manager.service';
import { PatientManagerService } from 'src/modules/patients/patients/application/patient-manager.service';
import { UpdatePatientWebDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/update-patient.dto';
import { ResendPatientInvitationEmailService } from 'src/modules/patients/patients/application/resend-patient-invitation-email.service';
import { ResendPatientInvitationEmailDto } from 'src/modules/patients/patients/infrastructure/in/web/dtos/resend-patient-invitation-email.dto';

@Resolver(() => Patient)
@UseGuards(...[AuthorizationGuard, AuthorizationProfessionalGuard])
export class PatientsWebResolver {
  constructor(
    private readonly gps: GetPatientManagerService,
    private readonly mcgs: ManagePatientGroupService,
    private readonly pms: PatientManagerService,
    private readonly rpie: ResendPatientInvitationEmailService,
  ) {}

  @Query(() => GetPatientForWebResponse)
  async getPatientForWeb(
    @Args('patient') dto: GetPatientForWebDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<GetPatientForWebResponse> {
    const patient = await this.gps.getPatient(dto.patient, dto.professional, selectors);
    return patient;
  }

  @Query(() => GetPatientsResponse)
  async getPatients(
    @Args('input') dto: GetPatientsDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<GetPatientsResponse> {
    const patientGroup = await this.gps.getPatients(dto, selectors);
    return patientGroup;
  }

  @Mutation(() => Patient)
  updatePatientForWeb(
    @Args('patient') dto: UpdatePatientWebDto,
    @Info(...selectorExtractor()) selectors: string[],
  ): Promise<Patient> {
    return this.pms.updatePatientInfo(dto, selectors);
  }
  @Mutation(() => Patient)
  managePatientGroup(@Args('input') dto: ManagePatientGroupDto): Promise<Patient> {
    return this.mcgs.managePatientGroup(dto);
  }

  @Mutation(() => Patient)
  managePatientState(
    @Args('input') dto: ManagePatientStateDto,
    @Info(...selectorExtractor()) selectors: string[],
  ): Promise<Patient> {
    return this.pms.managePatientState(dto, selectors);
  }
  @Mutation(() => Boolean)
  resendPatientInvitationEmail(@Args('input') dto: ResendPatientInvitationEmailDto): Promise<boolean> {
    return this.rpie.resendPatientInvitationEmail(dto);
  }
}
