import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUIDv7 } from 'node:crypto';
import { GetPatientQuestionaryDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/web/dtos/get-patient-questionary.dto';
import { UpdateAnswersAndAdditionalNotesDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/web/dtos/update-answers-and-additional-notes.dto';
import { UpdateAnswersDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/mobile/dtos/update-answers.dto';
import { PatientInternalQuestionaryPersistenceService } from 'src/modules/patients/patient-questionaries/infrastructure/out/patient-questionary-persistence.service';
import { PatientQuestionary } from 'src/modules/patients/patient-questionaries/infrastructure/out/patient-questionary.schema';
import { CreatePatientQuestionary } from 'src/modules/patients/patient-questionaries/infrastructure/out/questionary-config';
import { ErrorPatientQuestionaryEnum } from 'src/modules/patients/patient-questionaries/domain/patient-questionary-errors.enum';
import { GetQuestionaryForPatientDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/mobile/dtos/get-questionary-for-patient.dto';

@Injectable()
export class PatientQuestionaryManagerService {
  constructor(private readonly pqps: PatientInternalQuestionaryPersistenceService) {}

  async createQuestionary({
    questionaryGroups,
    ...restPatientQuestionary
  }: Omit<CreatePatientQuestionary, 'uuid'>): Promise<PatientQuestionary> {
    const questionaryCreated = await this.pqps.createPatientQuestionary({
      uuid: randomUUIDv7(),
      ...restPatientQuestionary,
      questionaryGroups: questionaryGroups.map(({ questionaryDetails, ...restGroup }) => ({
        ...restGroup,
        uuid: randomUUIDv7(),
        questionaryDetails: questionaryDetails.map((detail) => ({
          ...detail,
          uuid: randomUUIDv7(),
        })),
      })),
    });
    return questionaryCreated;
  }
  async getPatientQuestionaryForProfessional(
    { patient, professional }: GetPatientQuestionaryDto,
    selector: Record<string, number>,
  ): Promise<PatientQuestionary> {
    const questionary = await this.pqps.getPatientQuestionary({ patient, professional }, selector);
    return questionary;
  }
  async getQuestionaryForPatient(
    { patientQuestionary, patient, professional }: GetQuestionaryForPatientDto,
    selector: Record<string, number>,
  ): Promise<PatientQuestionary> {
    const questionary = await this.pqps.getPatientQuestionary({ uuid: patientQuestionary, patient, professional }, selector);
    return questionary;
  }
  async updateAnswers(dto: UpdateAnswersDto, selectors: Record<string, number>): Promise<PatientQuestionary> {
    const questionary = await this.pqps.updateAnswerAndAdditionalNotes(dto, selectors);
    if (!questionary) throw new BadRequestException(ErrorPatientQuestionaryEnum.NOT_FOUND);
    return questionary;
  }
  async updateAnswerAndAdditionalNotes(
    dto: UpdateAnswersAndAdditionalNotesDto,
    selectors: Record<string, number>,
  ): Promise<PatientQuestionary> {
    const questionary = await this.pqps.updateAnswerAndAdditionalNotes(dto, selectors);
    if (!questionary) throw new BadRequestException(ErrorPatientQuestionaryEnum.NOT_FOUND);
    return questionary;
  }
}
