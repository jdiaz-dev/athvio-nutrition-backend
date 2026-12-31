import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import {
  InternalQuestionary,
  InternalQuestionaryDocument,
} from 'src/modules/health/internal-questionary/infrastructure/out/internal-questionary.schema';
import { AthvioLoggerService } from 'src/shared/infrastructure/observability/athvio-logger.service';
import { MongodbQueryBuilder } from 'src/shared/infrastructure/database/mongodb-query-builder';
import { AsyncLocalStorage } from 'node:async_hooks';
import { Trazability } from 'src/shared/types';

@Injectable()
export class InternalQuestionaryPersistenceService extends MongodbQueryBuilder<InternalQuestionaryDocument> {
  constructor(
    @InjectModel(InternalQuestionary.name) protected readonly questionaryModel: Model<InternalQuestionaryDocument>,
    protected readonly logger: AthvioLoggerService,
    protected readonly als: AsyncLocalStorage<Trazability>,
  ) {
    super(questionaryModel, logger, InternalQuestionary.name, als);
  }
  async getQuestionary(): Promise<InternalQuestionary> {
    const questionaryRes = await this.initializeQuery(this.getQuestionary.name).findOne();
    return questionaryRes.toJSON();
  }
}
