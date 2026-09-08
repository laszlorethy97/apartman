import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateCheckoutSessionDto } from './dto/payment-checkout-session.dto';
import { BadRequestException } from '@nestjs/common';
import { CreateReservationDto } from 'src/reservation/dto/create-reservation.dto';
import { ReservationService } from 'src/reservation/reservation.service';
import { InjectRepository } from '@nestjs/typeorm';
import Stripe = require('stripe');
import { Apartman } from 'src/apartman/entities/apartman.entity';
import { Repository } from 'typeorm';
import { Reservation } from 'src/reservation/entities/reservation.entity';
import { InvoiceService } from 'src/invoice/invoice.service';
import { CreateInvoiceDto } from 'src/invoice/dto/create-invoice.dto';

@Injectable()
export class PaymentService {
    private stripe: Stripe;

    constructor(
        private configService: ConfigService,
        private readonly reservationService: ReservationService,
        @InjectRepository(Apartman)
        private readonly apartmanRepository: Repository<Apartman>,
        private readonly invoiceService: InvoiceService,
    ) {
        const secretKey = this.configService.get<string>('STRIPE_SECRET_KEY');
        if (!secretKey) {
        throw new Error('STRIPE_SECRET_KEY is not defined');
        }
        this.stripe = new Stripe(secretKey, { apiVersion: '2026-07-29.dahlia' });
    }


    async createCheckoutSession(dto: CreateCheckoutSessionDto, userId: number) {
        const unitAmount = this.calculatePrice(dto.startDate, dto.endDate);
        const session = await this.stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items: [
            {
                price_data: {
                currency: 'huf',
                product_data: { name: 'Apartman foglalás' },
                unit_amount: await unitAmount,
                },
                quantity: 1,
            },
            ],
            metadata: {
            userId: String(userId),
            startDate: dto.startDate,
            endDate: dto.endDate,
            headCount: String(dto.headCount),
            couponCode: dto.couponCode ?? '',
            },
            success_url: `${this.configService.get<string>('FRONTEND_URL', 'http://localhost:4200')}/booking-confirmed?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${this.configService.get<string>('FRONTEND_URL', 'http://localhost:4200')}/something-went-wrong`,
        });

        return { url: session.url };
    }

    private async calculatePrice(startDate: string, endDate: string): Promise<number> {
        const days = Math.ceil(
            (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24),
        ) + 1;
        const pricePerNight = await this.getApartmanPrice();
        return days * pricePerNight;
    }

    private async getApartmanPrice(): Promise<number>{
       const apartman = await this.apartmanRepository.findOneBy({id: 1});
        if(apartman && apartman.price) return apartman.price;
        throw new NotFoundException();
    }


    async confirmPayment(sessionId: string) {
        const session = await this.stripe.checkout.sessions.retrieve(sessionId);

        if (session.payment_status !== 'paid') {
        throw new BadRequestException();
        }

        const metadata = session.metadata;
        if (!metadata) {
        throw new BadRequestException();
        }
        const dto: CreateReservationDto = this.createDto(
            metadata.startDate,
            metadata.endDate,
            metadata.headCount,
            metadata.couponCode
        );

        const userId = Number(metadata.userId);
        const reservation: Reservation = await this.reservationService.create(userId, dto);
        const createInvoiceDto: CreateInvoiceDto =  {
            amount: await this.calculatePrice(metadata.startDate, metadata.endDate),
            userId: userId,
            reservationId: reservation.id,
            stripeID: sessionId
        }
        await this.invoiceService.create(createInvoiceDto);
        return reservation;
    }

    private createDto(start: string, end: string, headCount: string, code: string): CreateReservationDto{
        return  {
            startDate: new Date(start),
            endDate: new Date(end),
            headCount: Number(headCount),
            couponCode: code,
        };
    }
}
