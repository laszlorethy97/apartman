import { IsNumber, IsString, IsDateString } from 'class-validator';

export class CreateInvoiceDto {
    @IsNumber()
    amount!: number;

    @IsNumber()
    userId!: number;

    @IsNumber()
    reservationId!: number;

    @IsString()
    stripeID!: string;
}
