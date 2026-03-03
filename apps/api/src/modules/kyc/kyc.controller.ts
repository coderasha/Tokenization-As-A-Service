import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('kyc')
export class KycController {
  @Post(':userId/submit')
  submit(@Param('userId') userId: string, @Body() body: { documentKeys: string[] }) {
    return {
      userId,
      submittedAt: new Date().toISOString(),
      status: 'pending_review',
      documentCount: body.documentKeys.length
    };
  }

  @Get(':userId/status')
  status(@Param('userId') userId: string) {
    return { userId, status: 'approved', reviewedAt: new Date().toISOString() };
  }
}
