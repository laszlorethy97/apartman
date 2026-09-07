import { Body, Controller, Post, Get, Query, UseGuards, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreateCheckoutSessionDto } from './dto/payment-checkout-session.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

    @UseGuards(JwtAuthGuard)
    @Post('checkout-session')
    async createCheckoutSession(@Req() req: any, @Body() dto: CreateCheckoutSessionDto) {
        return this.paymentService.createCheckoutSession(dto, req.user.id);
    }

    @Get('confirm')
    async confirmPayment(@Query('session_id') sessionId: string) {
        return this.paymentService.confirmPayment(sessionId);
    }
}