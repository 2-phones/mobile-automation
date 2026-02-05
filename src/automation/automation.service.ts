import { Injectable, Logger } from '@nestjs/common';
import { remote } from 'webdriverio';
import { ContactsPage as Page } from './contacts.page';

@Injectable()
export class AutomationService {
  private readonly logger = new Logger(AutomationService.name);
  private driver: any;

  /**
   * [메인 실행 함수] 전체 테스트 시나리오를 순차적으로 실행합니다.
   */
  async runContactScenario() {
    this.logger.log('--- 테스트 시나리오 시작 ---');
    this.driver = await remote(this.getAppiumConfig());

    try {
      // [케이스 2] 이름 필드 최대 길이 저장 (A를 50번 반복)
      await this.executeSaveContact("A".repeat(50), "01012345678");

      // [케이스 3] 이름 외 나머지 필드 공란으로 저장
      await this.executeSaveContact("OnlyNameUser", "");

      // [케이스 5] USIM 연락처 499개를 단말기로 이동
      await this.executeSimImport();

      return { success: true, message: '모든 테스트가 성공적으로 완료되었습니다.' };
    } catch (error) {
      this.logger.error(`테스트 실패: ${error.message}`);
      return { success: false, error: error.message };
    } finally {
      // 테스트 종료 후 반드시 세션을 닫아 단말기 연결을 해제합니다.
      if (this.driver) await this.driver.deleteSession();
    }
  }

  /**
   * [공통 액션] 단일 연락처를 저장하는 동작입니다. (2번, 3번 케이스)
   */
  private async executeSaveContact(name: string, phone: string) {
    this.logger.log(`연락처 저장 시도: ${name}`);
    
    // 1. 추가(+) 버튼 클릭
    await (await this.driver.$(Page.addBtn)).click();

    // 2. 이름 필드 입력
    await (await this.driver.$(Page.nameField)).setValue(name);

    // 3. 번호가 전달된 경우에만 전화번호 입력 (공란 테스트 대응)
    if (phone) {
      await (await this.driver.$(Page.phoneField)).setValue(phone);
    }

    // 4. 저장 버튼 클릭 후 처리 대기
    await (await this.driver.$(Page.saveBtn)).click();
    await this.driver.pause(2000); // UI 반영을 위한 짧은 대기
  }

  /**
   * [복합 액션] SIM 카드의 모든 연락처를 단말기로 복사합니다. (5번 케이스)
   */
  private async executeSimImport() {
    this.logger.log('SIM 연락처 가져오기 시작...');
    const d = this.driver;

    await (await d.$(Page.menuBtn)).click();      // 메뉴 열기
    await (await d.$(Page.manageBtn)).click();    // 연락처 관리 진입
    await (await d.$(Page.importBtn)).click();    // 가져오기 선택
    await (await d.$(Page.simOption)).click();    // 출처: SIM 카드
    await (await d.$(Page.selectAll)).click();    // 모든 연락처 선택
    await (await d.$(Page.doneBtn)).click();      // 선택 완료
    await (await d.$(Page.targetPhone)).click();  // 대상: 휴대전화 저장
    await (await d.$(Page.importBtn)).click();    // 최종 가져오기 실행
    
    // 499개 대량 이동은 시간이 걸리므로 진행바가 사라질 때까지 대기합니다.
    await this.waitForProgress();
  }

  /**
   * [보조 함수] 진행바(Progress Bar)가 사라질 때까지 기다립니다. (최대 5분)
   */
  private async waitForProgress() {
    this.logger.log('데이터 전송 중... 완료될 때까지 대기합니다.');
    const progressBar = await this.driver.$(Page.progressBar);
    
    // reverse: true 설정으로 요소가 '사라질 때까지' 기다립니다.
    await progressBar.waitForDisplayed({ 
      timeout: 300000, 
      reverse: true 
    });
    this.logger.log('데이터 전송 완료.');
  }

  /**
   * [설정 함수] Appium 접속을 위한 기기 및 앱 정보를 정의합니다.
   */
  private getAppiumConfig() {
    return {
      hostname: '127.0.0.1',
      port: 4723,
      path: '/',
      capabilities: {
       platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'R3CXA0C2KZP',
        
        // [수정됨] 터미널에서 확인한 실제 삼성 연락처 패키지 명
        'appium:appPackage': 'com.samsung.android.app.contacts', 
        
        // [수정됨] 터미널에서 확인한 실제 액티비티 명
        'appium:appActivity': 'com.samsung.android.contacts.contactslist.PeopleActivity',
        
        'appium:noReset': true,
        'appium:newCommandTimeout': 3600,
      }
    };
  }
}