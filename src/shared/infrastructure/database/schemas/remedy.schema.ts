import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export enum EvidenceLevel {
  TRADITION = 1,
  LABORATORY = 2,
  ANIMAL_EXPERIMENT = 3,
  HUMAN_PILOT = 4,
  CONTROLLED_TRIAL = 5,
  META_ANALYSIS = 6,
}
const EVIDENCE_LEVELS = Object.values(EvidenceLevel).filter((level) => typeof level === 'number');

export enum PopulationGroup {
  CHILD = 'CHILD',
  ADOLESCENT = 'ADOLESCENT',
  ADULT = 'ADULT',
  PREGNANT = 'PREGNANT',
  BREASTFEEDING = 'BREASTFEEDING',
  OLDER_ADULT = 'OLDER_ADULT',
}

export enum Suitability {
  YES = 'YES',
  AS_FOOD = 'AS_FOOD',
  CAUTION = 'CAUTION',
  NO = 'NO',
}

@Schema({ _id: false, timestamps: false })
export class Study {
  @Prop({ type: String, required: true })
  citation: string;

  @Prop({ type: String, required: false })
  url?: string;

  @Prop({ type: String, required: false })
  details?: string;

  @Prop({ type: Boolean, required: false })
  isKeyStudy?: boolean;
}
export const StudySchema = SchemaFactory.createForClass(Study);

@Schema({ _id: false, timestamps: false })
export class Evidence {
  @Prop({ type: Number, enum: EVIDENCE_LEVELS, required: true })
  level: EvidenceLevel;

  @Prop({ type: String, required: false })
  summary?: string;

  @Prop({ type: [StudySchema], required: false, default: undefined })
  studies?: Study[];
}
export const EvidenceSchema = SchemaFactory.createForClass(Evidence);

@Schema({ _id: false, timestamps: false })
export class PopulationGuideline {
  @Prop({ type: String, enum: PopulationGroup, required: true })
  group: PopulationGroup;

  @Prop({ type: String, enum: Suitability, required: true })
  suitability: Suitability;

  @Prop({ type: String, required: false })
  details?: string;
}
export const PopulationGuidelineSchema = SchemaFactory.createForClass(PopulationGuideline);

@Schema({ _id: false, timestamps: false })
export class Variant {
  //example: dispepsia, ulcera, reflux
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: false })
  benefit?: string;

  @Prop({ type: String, required: false })
  dosage?: string;

  @Prop({ type: String, required: false })
  duration?: string;

  @Prop({ type: [PopulationGuidelineSchema], required: false, default: undefined })
  populationGuidelines?: PopulationGuideline[];

  @Prop({ type: [EvidenceSchema], required: false, default: undefined })
  evidences?: Evidence[];

  @Prop({ type: String, required: false })
  instructions?: string;
}
export const VariantSchema = SchemaFactory.createForClass(Variant);

@Schema({ _id: false, timestamps: false })
export class Remedy {
  @Prop({ type: String, required: true })
  disease: string;

  @Prop({ type: [VariantSchema], required: false, default: undefined })
  variants?: Variant[];

  @Prop({ type: [String], required: false })
  contraindications?: string[];
}
export const RemedySchema = SchemaFactory.createForClass(Remedy);
