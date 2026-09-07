import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Reservation } from 'src/reservation/entities/reservation.entity';
import { Invoice } from './entities/invoice.entity';
import { Repository } from 'typeorm';
import { CreateInvoiceDto } from './dto/create-invoice.dto';


@Injectable()
export class InvoiceService {

  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(Reservation)
    private readonly reservationRepository: Repository<Reservation>,
  ){}

  async create(creatInvoiceDto: CreateInvoiceDto) {
    const reservation = await this.reservationRepository.findOneBy({id: creatInvoiceDto.reservationId});
    if(!reservation) throw new NotFoundException();
    const invoice: Invoice = this.invoiceRepository.create(creatInvoiceDto);
    invoice.issueDate = new Date(Date.now());
    invoice.paidAt = new Date(Date.now());
    const savedInvoice = await this.invoiceRepository.save(invoice);
    await this.reservationRepository
      .createQueryBuilder()
      .relation(Reservation, 'invoice')
      .of(reservation.id)
      .set(savedInvoice.id);
    return savedInvoice;
  }
}
