import { Controller, Post } from '@nestjs/common';
import { AutomationService } from './automation.service';

@Controller('automation')
export class AutomationController {
  constructor(private readonly automationService: AutomationService) {}

  @Post('run')
  async runTest() {
    console.log('--- 웹으로부터 테스트 시작 요청을 받았습니다 ---');
    return await this.automationService.runContactScenario();
  }
}