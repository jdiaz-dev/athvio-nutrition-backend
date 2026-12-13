import {
  PatientQuestionaryDetail,
  PatientQuestionaryDocument,
  PatientQuestionaryGroup,
} from 'src/modules/patients/patient-questionaries/infrastructure/out/patient-questionary.schema';

type CreatePatientQuestionaryDetail = Omit<
  PatientQuestionaryDetail,
  '_id' | 'options' | 'optionType' | 'fieldName' | 'associatedQuestion'
>;

export type CreatePatientQuestionary = Pick<PatientQuestionaryDocument, 'uuid' | 'patient' | 'professional'> & {
  questionaryGroups: (Omit<PatientQuestionaryGroup, '_id' | 'questionaryDetails'> & {
    questionaryDetails: CreatePatientQuestionaryDetail[];
  })[];
};

type QuestionaryDetailBody = Omit<PatientQuestionaryDetail, '_id' | 'isDeleted'> & { questionaryDetail: string };

export type UpdateQuestionaryDetail = Omit<AddQuestionaryDetail, 'questionaryDetailBodies'> & {
  questionaryDetailBodies: QuestionaryDetailBody[];
};
