import { Module } from '@nestjs/common';
import { EmailTemplatesService } from 'src/modules/mail/infrastructure/out/mail-templates.service';
import { MailService } from 'src/modules/mail/infrastructure/out/mail.service';

@Module({
  providers: [MailService, EmailTemplatesService],
  exports: [EmailTemplatesService],
})
export class MailModule {}
