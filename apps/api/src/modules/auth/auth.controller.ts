import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('wallet/verify')
  verifyWallet(@Body() body: { wallet: string; signature: string; message: string }) {
    return {
      wallet: body.wallet,
      verified: Boolean(body.signature && body.message),
      profileStatus: 'kyc_required'
    };
  }
}
