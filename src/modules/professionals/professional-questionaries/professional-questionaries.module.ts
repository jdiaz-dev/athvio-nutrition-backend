import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthModule } from 'src/modules/auth/auth/auth.module';
import {
  ProfessionalQuestionary,
  ProfessionalQuestionarySchema,
} from 'src/modules/professionals/professional-questionaries/infrastructure/out/professional-questionary.schema';
import { ProfessionalInternalQuestionaryPersistenceService } from 'src/modules/professionals/professional-questionaries/infrastructure/out/professional-questionary-persistence.service';
import { ProfessionalQuestionaryManager } from 'src/modules/professionals/professional-questionaries/application/profesional-questionary-manager.service';
import { ProfessionalQuestionaryResolver } from 'src/modules/professionals/professional-questionaries/infrastructure/in/professional-questionary.resolver';
import { CustomQuestionaryDetailResolver } from 'src/modules/professionals/professional-questionaries/infrastructure/in/custom-questionary-detail.resolver';
import { CustomQuestionaryDetailsPersistenceService } from 'src/modules/professionals/professional-questionaries/infrastructure/out/custom-questionary-details-persistence.service';
import { InternalQuestionaryModule } from 'src/modules/health/internal-questionary/internal-questionary.module';

const resolvers = [ProfessionalQuestionaryResolver, CustomQuestionaryDetailResolver];
const services = [
  ProfessionalQuestionaryManager,
  CustomQuestionaryDetailsPersistenceService,
  ProfessionalInternalQuestionaryPersistenceService,
];

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ProfessionalQuestionary.name, schema: ProfessionalQuestionarySchema }]),
    forwardRef(() => AuthModule),
    InternalQuestionaryModule,
  ],
  providers: [...resolvers, ...services],
  exports: [ProfessionalQuestionaryManager],
})
export class ProfessionalQuestionariesModule {}
