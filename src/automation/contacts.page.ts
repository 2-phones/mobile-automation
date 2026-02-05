export const ContactsPage = {
  // 1. 추가(+) 버튼: 리소스 ID와 한글/영어 설명을 모두 넣었습니다.
  addBtn: '//android.widget.ImageView[@resource-id="com.samsung.android.app.contacts:id/menu_create_contact"] | //*[@content-desc="연락처 추가"] | //*[@content-desc="Create contact"] | //android.widget.Button[@resource-id="com.samsung.android.app.contacts:id/floating_action_button"]',

  // 2. 이름 입력 필드: 삼성은 보통 '이름'이라는 힌트 텍스트를 가집니다.
  nameField: '//android.widget.EditText[@text="이름"] | //android.widget.EditText[@text="Name"]',

  // 3. 전화번호 입력 필드
  phoneField: '//android.widget.EditText[@text="전화번호"] | //android.widget.EditText[@text="Phone"]',

  // 4. 저장 버튼: '저장' 또는 '완료' 버튼
  saveBtn: '//android.widget.TextView[@text="저장"] | //android.widget.TextView[@text="Save"] | //android.widget.Button[@text="저장"] | id:com.samsung.android.app.contacts:id/menu_done',

  // --- 아래는 SIM 가져오기용 (나중에 에러 나면 수정 가능) ---
  menuBtn: '//android.widget.ImageView[@content-desc="메뉴"] | //android.widget.ImageView[@content-desc="More options"]',
  manageBtn: '//*[@text="연락처 관리"]',
  importBtn: '//*[@text="연락처 가져오기/내보내기"] | //*[@text="연락처 가져오기"]',
  simOption: '//*[@text="SIM 카드"]',
  selectAll: '//*[@text="전체"] | //*[@text="All"]',
  doneBtn: '//*[@text="완료"] | //*[@text="Done"]',
  targetPhone: '//*[@text="휴대전화"] | //*[@text="Phone"]',
  progressBar: 'id:com.samsung.android.app.contacts:id/progress_bar', 
};