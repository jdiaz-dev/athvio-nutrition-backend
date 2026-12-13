import { InputType } from '@nestjs/graphql';
import { GetLastPlanificationDto } from 'src/modules/patients/planifications/infrastructure/in/dtos/get-last-planification.dto';

@InputType()
export class GetPlanificationsDto extends GetLastPlanificationDto {}
