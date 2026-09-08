import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
import { Transporter } from 'nodemailer';

@Injectable()
export class MailService {

    private readonly transporter: Transporter;

    constructor(private readonly configService: ConfigService){
        this.transporter = nodemailer.createTransport({
        host: this.configService.get<string>('MAIL_HOST'),
        port: Number(this.configService.get<string>('MAIL_PORT')),
        secure: false,
    });
    }

    async sendInvoiceEmail(targetEmail: string, emailText: string){
        await this.transporter.sendMail({
            from: this.configService.get<string>('MAIL_FROM'),
            to: targetEmail,
            subject: 'booking confirmation',
            text: emailText,
        });
    }
}
