import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Reservation } from 'src/reservation/entities/reservation.entity';
import { Invoice } from './entities/invoice.entity';
import { Repository } from 'typeorm';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { MailService } from 'src/mail/mail.service';



@Injectable()
export class InvoiceService {

  private readonly logger: Logger = new Logger(InvoiceService.name);

  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(Reservation)
    private readonly reservationRepository: Repository<Reservation>,
    private readonly mailService: MailService,
  ){}

  async create(createInvoiceDto: CreateInvoiceDto) {
    const reservation = await this.reservationRepository.findOne({
      where: {id: createInvoiceDto.reservationId},
      relations: ['user'],
    });
    if(!reservation) throw new NotFoundException();
    const invoice: Invoice = this.invoiceRepository.create(createInvoiceDto);
    invoice.issueDate = new Date(Date.now());
    invoice.paidAt = new Date(Date.now());
    const savedInvoice = await this.invoiceRepository.save(invoice);
    await this.reservationRepository
      .createQueryBuilder()
      .relation(Reservation, 'invoice')
      .of(reservation.id)
      .set(savedInvoice.id);
    try{
      await this.sendMail(reservation, savedInvoice);
    }catch(e){
      this.logger.error('Failed to send invoice email', e);
    }
    
    return savedInvoice;
  }

  private async sendMail(reservation: Reservation, invoice: Invoice){
    const emailText: string = this.createEmailText(reservation, invoice);
    await this.mailService.sendInvoiceEmail(reservation.user.email, emailText); 
  }

  private createEmailText(reservation: Reservation, invoice: Invoice): string{
    return `Dear ${reservation.user.firstname} ${reservation.user.lastName}\n`
    + `Thank you for choosing to book with us!\n`
    + `Please find your booking invoice details below:\n\n`
    + `Booking period: ${reservation.startDate} - ${reservation.endDate}\n`
    + `Invoice date: ${invoice.issueDate}\n`
    + `Total amount: ${invoice.amount}\n\n`
    + `We look forward to welcoming you!\n\n`
    + `Kind regards,\n`
    + `Arnyas Apartman Team`;
  }


  async getInvoice(sessionId: string): Promise<Invoice|null>{
    return this.invoiceRepository.findOne({
        where: {stripeID: sessionId},
        relations: ['reservation']
    });
  }
}
