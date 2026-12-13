import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SignUpPatientFromMobileDto } from 'src/modules/auth/auth/infrastructure/in/mobile/dtos/sign-up-patient-from-mobile.dto';
import { SignUpPatientDto, SignUpPatientResponse } from 'src/modules/auth/auth/infrastructure/in/web/dtos/sign-up-patient.dto';
import { EncryptionService } from 'src/modules/auth/auth/application/services/encryption.service';
import { UserManagamentService } from 'src/modules/auth/users/application/user-management.service';
import { PatientManagerService } from 'src/modules/patients/patients/application/patient-manager.service';
import { ProfessionalsManagementService } from 'src/modules/professionals/professionals/application/professionals-management.service';
import { ProfessionalQuestionaryManager } from 'src/modules/professionals/professional-questionaries/application/profesional-questionary-manager.service';
import { PatientQuestionaryManagerService } from 'src/modules/patients/patient-questionaries/application/patient-questionary-manager.service';
import { ErrorAuthEnum } from 'src/modules/auth/auth/domain/auth-errors.enum';
import { LayersServer, OriginPatientEnum, PatientState } from 'src/shared/enums/project';
import { CreateUserService } from 'src/modules/auth/users/application/create-user.service';
import { UserValidated } from 'src/modules/auth/auth/application/ports/in/validate-user.use-case';
import { EmailTemplatesService } from 'src/modules/mail/infrastructure/out/mail-templates.service';
import { BiologicalTerrainAssessmentManager } from 'src/modules/patients/biological-terrain-assessment/application/biological-terrain-manager.service';
import { TerrainAssessmentManager } from 'src/modules/health/terrain-assessment/application/terrain-manager.service';

@Injectable()
export class PatientOnboardingManagerService {
  private layer = LayersServer.APPLICATION;

  constructor(
    private readonly configService: ConfigService,
    private readonly prms: ProfessionalsManagementService,
    private readonly ums: UserManagamentService,
    private readonly pms: PatientManagerService,
    private readonly qcm: ProfessionalQuestionaryManager,
    private readonly pqms: PatientQuestionaryManagerService,
    private readonly cus: CreateUserService,
    private readonly tam: TerrainAssessmentManager,
    private readonly btam: BiologicalTerrainAssessmentManager,
    private readonly ets: EmailTemplatesService,
  ) {}
  async onboardingForWeb(
    { professional, userInfo, additionalInfo }: SignUpPatientDto,
    isPatientDemo: boolean = false,
  ): Promise<SignUpPatientResponse> {
    const userEmail = await this.ums.getUserByEmail(userInfo.email);
    if (userEmail) throw new BadRequestException(ErrorAuthEnum.EMAIL_EXISTS, this.layer);

    const _proffesional = await this.prms.getProfessionalByUuid(professional, { 'uuid': 1, 'user.uuid': 1 });

    const { uuid, firstname, lastname, email } = await this.cus.createUserForWebPatient(userInfo.email, {
      firstname: userInfo.firstname,
      lastname: userInfo.lastname,
      ...additionalInfo,
    });

    const patient = await this.pms.createPatient({
      professional,
      user: uuid,
      ...additionalInfo,
      origin: OriginPatientEnum.WEB,
      isActive: true,
    });

    const { questionaryGroups } = await this.qcm.getProfessionalQuestionary(professional);
    await this.pqms.createQuestionary({
      patient: patient.uuid,
      professional: _proffesional.uuid,
      questionaryGroups: questionaryGroups.map(({ _id, questionaryDetails, ...restGroup }) => ({
        ...restGroup,
        questionaryDetails: questionaryDetails.map(
          ({ _id, uuid, options, optionType, fieldName, associatedQuestion, ...rest }) => ({
            ...rest,
            uuid,
            professionalQuestionaryDetail: uuid,
          }),
        ),
      })),
    });
    const { _id, ...rest } = await this.tam.getAssessment();
    await this.btam.createBiologicalAssessment({ patient: patient.uuid, ...rest });
    isPatientDemo;
    this.sendMail;
    // await this.sendMail(_proffesional.uuid, _proffesional.user.uuid, { uuid, firstname, lastname, email }, isPatientDemo);
    const _patient = {
      ...patient,
      userInfo: {
        firstname: firstname,
        lastname: lastname,
        email: email,
      },
    };
    return _patient;
  }
  async onboardingForMobile({ email, password }: SignUpPatientFromMobileDto): Promise<UserValidated> {
    const user = await this.ums.getUserByEmail(email);
    if (user) throw new BadRequestException(ErrorAuthEnum.EMAIL_EXISTS, this.layer);

    const { uuid, role } = await this.cus.createUserForMobilePatient(email, {
      password: EncryptionService.encrypt(password),
    });

    await this.pms.createPatient({
      user: uuid,
      isActive: true,
      origin: OriginPatientEnum.MOBILE,
      state: PatientState.ACTIVE,
    });

    return { uuid, role };
  }
  private async sendMail(
    professionalUUID: string,
    professionalUserUUID: string,
    patientUser: { uuid: string; firstname: string; lastname: string; email: string },
    isPatientDemo: boolean,
  ): Promise<void> {
    const isProductionTesterProfessionalId =
      this.configService.getOrThrow<string>('productionTesterProfessionalId') === professionalUUID;

    if (!isPatientDemo && !isProductionTesterProfessionalId) {
      const { firstname: professionalFirstname, lastname: professionalLastname } =
        await this.ums.getUserByUuid(professionalUserUUID);

      await this.ets.sendInvitationPatientEmail(
        professionalFirstname,
        professionalLastname,
        patientUser.uuid,
        patientUser.email,
        patientUser.firstname,
      );
    }
  }
}
