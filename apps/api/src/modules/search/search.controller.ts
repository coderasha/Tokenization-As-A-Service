import { Controller, Get, Query } from '@nestjs/common';

@Controller('search')
export class SearchController {
  @Get('assets')
  assets(@Query('q') query?: string, @Query('category') category?: string) {
    return {
      query: query || '',
      category: category || 'all',
      total: 0,
      hits: []
    };
  }
}
