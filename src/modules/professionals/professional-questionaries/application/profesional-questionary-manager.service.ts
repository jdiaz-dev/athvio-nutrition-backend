import { randomUUIDv7 } from 'node:crypto';
import { AddCustomQuestionaryDetailsDto } from 'src/modules/professionals/professional-questionaries/infrastructure/in/dtos/add-custom-questionary-details.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateQuestionary } from 'src/modules/professionals/professional-questionaries/infrastructure/out/professional-questionary';
import { ProfessionalInternalQuestionaryPersistenceService } from 'src/modules/professionals/professional-questionaries/infrastructure/out/professional-questionary-persistence.service';
import { ProfessionalQuestionary } from 'src/modules/professionals/professional-questionaries/infrastructure/out/professional-questionary.schema';
import { ErrorProfessionalQuestionary } from 'src/modules/professionals/professional-questionaries/domain/professional-questionary-errors.enum';
import { LayersServer } from 'src/shared/enums/project';
import { DeleteCustomQuestionaryDetailsDto } from 'src/modules/professionals/professional-questionaries/infrastructure/in/dtos/delete-custom-questionary-details.dto';
import { UpdateCustomQuestionaryDetailsDto } from 'src/modules/professionals/professional-questionaries/infrastructure/in/dtos/update-custom-questionary-details.dto';
import { EnableQuestionaryDetailsDto } from 'src/modules/professionals/professional-questionaries/infrastructure/in/dtos/enable-questionary-details.dto';
import { CustomQuestionaryDetailsPersistenceService } from 'src/modules/professionals/professional-questionaries/infrastructure/out/custom-questionary-details-persistence.service';
import { InternalQuestionaryPersistenceService } from 'src/modules/health/internal-questionary/infrastructure/out/internal-questionary-persistence.service';

@Injectable()
export class ProfessionalQuestionaryManager {
  private layer = LayersServer.APPLICATION;

  constructor(
    private readonly qps: InternalQuestionaryPersistenceService,
    private qcps: ProfessionalInternalQuestionaryPersistenceService,
    private oqdp: CustomQuestionaryDetailsPersistenceService,
  ) {}

  async createQuestionary(professional: string): Promise<ProfessionalQuestionary> {
    const globalQuestionary = await this.qps.getQuestionary();
    const questionary: CreateQuestionary = {
      uuid: randomUUIDv7(),
      professional,
      questionaryGroups: globalQuestionary.questionaryGroups.map(({ questionaryDetails, ...group }) => ({
        ...group,
        questionaryDetails: questionaryDetails.map(({ options, ...detail }) => ({
          ...detail,
          uuid: randomUUIDv7(),
          ...(options && {
            options: options.map(({ focusedQuestions, ...option }) => ({
              ...option,
              ...(focusedQuestions && {
                focusedQuestions: focusedQuestions.map((focusedQuestion) => ({ ...focusedQuestion, uuid: randomUUIDv7() })),
              }),
            })),
          }),
        })),
        uuid: randomUUIDv7(),
      })),
    };

    const questionaryCreated = await this.qcps.createQuestionary(questionary);
    return questionaryCreated;
  }
  async getProfessionalQuestionary(professional: string, selector?: Record<string, number>): Promise<ProfessionalQuestionary> {
    const questionary = await this.qcps.getProfessionalQuestionary(professional, selector);
    return questionary;
  }
  async enableQuestionaryDetails(
    dto: EnableQuestionaryDetailsDto,
    selectors: Record<string, number>,
  ): Promise<ProfessionalQuestionary> {
    const questionary = await this.qcps.enableMultipleQuestionaryDetail(dto, selectors);
    return questionary;
  }
  async addQuestionaryDetail(
    { questionary, professional, questionaryGroup, questionaryDetailsInput }: AddCustomQuestionaryDetailsDto,
    selector: Record<string, number>,
  ) {
    const _questionary = await this.oqdp.addQuestionaryDetail(
      {
        questionary,
        professional,
        questionaryGroup,
        questionaryDetailBodies: questionaryDetailsInput.map((item) => ({ uuid: randomUUIDv7(), ...item })),
      },
      selector,
    );
    if (!_questionary) throw new BadRequestException(ErrorProfessionalQuestionary.QUESTIONARY_NOT_FOUND, this.layer);

    return _questionary;
  }
  async updateQuestionaryDetail(
    { questionary, professional, questionaryGroup, questionaryDetailsInput }: UpdateCustomQuestionaryDetailsDto,
    selector: Record<string, number>,
  ) {
    const _questionary = await this.oqdp.updateQuestionaryDetail(
      {
        questionary,
        professional,
        questionaryGroup,
        questionaryDetailBodies: questionaryDetailsInput.map((item) => ({ ...item, fieldType: 'text' })),
      },
      selector,
    );
    if (!_questionary) throw new BadRequestException(ErrorProfessionalQuestionary.QUESTIONARY_NOT_FOUND, this.layer);

    return _questionary;
  }
  async deleteQuestionaryDetail(dto: DeleteCustomQuestionaryDetailsDto, selector: Record<string, number>) {
    const _questionary = await this.oqdp.deleteQuestionaryDetail({ ...dto }, selector);
    if (!_questionary) throw new BadRequestException(ErrorProfessionalQuestionary.QUESTIONARY_NOT_FOUND, this.layer);

    return _questionary;
  }
}
