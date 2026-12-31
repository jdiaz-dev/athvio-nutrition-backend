import { UseGuards } from '@nestjs/common';
import { Args, Info, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthorizationGuard } from 'src/modules/auth/auth/infrastructure/in/web/guards/authorization.guard';
import { AuthorizationProfessionalGuard } from 'src/shared/infrastructure/nestjs/guards/authorization-professional.guard';
import { selectorExtractorForAggregation } from 'src/shared/helpers/graphql-helpers';
import { PatientQuestionaryManagerService } from 'src/modules/patients/patient-questionaries/application/patient-questionary-manager.service';
import { PatientQuestionary } from 'src/modules/patients/patient-questionaries/infrastructure/out/patient-questionary.schema';
import { GetPatientQuestionaryDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/web/dtos/get-patient-questionary.dto';
import { UpdateAnswersAndAdditionalNotesDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/web/dtos/update-answers-and-additional-notes.dto';
import { SendPatientQuestionaryDto } from 'src/modules/patients/patient-questionaries/infrastructure/in/web/dtos/send-patient-questionary.dto';
import { SendPatientQuestionaryService } from 'src/modules/patients/patient-questionaries/application/send-patient-questionary.service';

@Resolver()
@UseGuards(...[AuthorizationGuard, AuthorizationProfessionalGuard])
export class PatientQuestionaryWebResolver {
  constructor(
    private readonly pqms: PatientQuestionaryManagerService,
    private readonly spqs: SendPatientQuestionaryService,
  ) {}

  @Query(() => PatientQuestionary)
  getPatientQuestionary(
    @Args('input') dto: GetPatientQuestionaryDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<PatientQuestionary> {
    return this.pqms.getPatientQuestionaryForProfessional(dto, selectors);
  }
  @Mutation(() => PatientQuestionary)
  updateAnswersAndAdditionalNotes(
    @Args('input') dto: UpdateAnswersAndAdditionalNotesDto,
    @Info(...selectorExtractorForAggregation()) selectors: Record<string, number>,
  ): Promise<PatientQuestionary> {
    return this.pqms.updateAnswerAndAdditionalNotes(dto, selectors);
  }
  @Mutation(() => Boolean)
  sendPatientQuestionary(@Args('input') dto: SendPatientQuestionaryDto): Promise<boolean> {
    return this.spqs.sendPatientQuestionary(dto);
  }
}
