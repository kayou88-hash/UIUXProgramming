# 12주차 기록

## 1. 사용자(user)가 무엇을 하는지
사용자는 메뉴와 캐릭터를 선택하고, 캐릭터 선점 및 내역을 확일합니다.
## 2. 화면에서 무엇이 바뀌는지
선택한 메뉴와 카드의 상태표시
선점 완료 및 취소에 따른 목록 변경
PC와 모바일 화면에 따른 메뉴 및 카드 배치 변경

## 3. 어떤 코드로 연결했는지
CSS변수로 색상 관리
:checked, :focus-visible, .is-active 선택 및 초점 표시
createReservationCard() 반복 카드 생성
shpowReservationCards() 목록 갱신

## 4. 테스트 결과
메뉴 선택 시 활성화 표시 및 해당 영역 이동 확인
지역 캐릭터 선택 시 선택 강조 확인
선점 취소 시 카드 상태와 필터별 목록 변경 확인
키보드Tab이동 및 초점 표시 확인
PC사이드바 모바일 메뉴, 카드 배치 확인


# 11주차 기록

## 1. 사용자(user)가 무엇을 하는지
사용자는 TAB키를 이용하여 메뉴를 이동하고 선택된 내용의 강조 효과를 확인하며, 키보드로 웹페이지를 조작할 수 있습니다.
## 2. 화면에서 무엇이 바뀌는지
선택된 메뉴의 필터에 굵기 및 밑줄 표시
메뉴 선택에 따라 탭 제목 변경
입력 글자 수와 오류 시 상태 안내
키보드 Tab 이동
Esc키로 모바일 메뉴 닫기 가능

## 3. 어떤 코드로 연결했는지
aria-current, aria-pressed 선택 상태 표시
document.title 탭 제목 변경
addEventListener("keydown") ESC처리
focus() 키보드 이동
aria-label, alt 요소 설명
aria-live 상태 변경 안내
CSS 에서 focus-visible 초첨표시

## 4. 테스트 결과
Tab, Enter, Esc 동작 확인
Windows내래이터 낭독 확인(Windows+Ctrl+Enter)
모바일 화면 메뉴 열기,닫기 확인

# 10주차 기록

## 1. 사용자(user)가 무엇을 하는지
사용자는 상단 메뉴에서 원하는 메뉴로 이동하고, 저장된 캐릭터 선점 내역 상태를 확인합니다. 모바일에서는 상단 메뉴를 열고 닫을 수 있습니다.
## 2. 화면에서 무엇이 바뀌는지
선택한 메뉴가 강조
선점 내역을 전체, 선점완료, 취소됨으로 구분
선점 취소해도 기록이 유지
모바일 화면 상단 메뉴 열기,닫기 확인 가능
## 3. 어떤 코드로 연결했는지
addEventListener() 클릭 이벤트 연결
classList.toggle() 메뉴 선택 상태 변경
location.hash 현재 주소 확인
filter()로 선점 내역 표시
cancelled 캐릭터 취소 상태 확인
localStorage에 변경된 선점 내역 저장
showReservationCardws() 화면 갱신

# 9주차 기록

## 1. 사용자(user)가 무엇을 하는지
사용자는 선점할 캐릭터의 기본 설정을 선택 후 불필요하면 삭제 버튼을 선택합니다.
## 2. 화면에서 무엇이 바뀌는지
사용자의 선점에 따라 선점 목록에 캐릭터가 쌓이고 불필요시에 삭제시 삭제 확인 팝업이 뜨고, 취소를 누르면 기존 목록이 유지됩니다.
## 3. 어떤 코드로 연결했는지
addEventListener로 삭제 버튼의 클릭 이벤트 연결
confirm()ㅇ로 삭제 여부 확인
splice()로 배열에서 해당 캐릭터 삭제
localstorage에 변경된 목록을 저장하고, showReservationCards()로 화면을 갱신


# 6주차 이벤트 처리와 동적 UI 기록
## 라이트 다크 버전 수정중
## 이미지 추가중
## input 글자수 10자 max 수정
    const maxLength = nicknameInput.maxLength;
    const currentLength = Math.min(nicknameInput.value.length);

    nicknameCount.textContent = currentLength + " / " + maxLength;


# 5주차 사용자 행동에 반응하는 화면 만들기 기록

## 1. 사용자(user)가 무엇을 하는지
사전예약 폼에 이메일을 입력합니다.
## 2. 화면에서 무엇이 바뀌는지
사전예약 버튼 선택 후 버튼의 속성과 하단의 안내문구가 변경이 됩니다.
## 3. 어떤 코드로 연결했는지
고정되는 값은 const 제출 뒤 값을 변경하는 것은 let 을 사용합니다. 
is-success 성공상태 규칙을 만들어줍니다.
classList로 상태 스타일을 바꿉니다.
is-success로 웹페이지에서는 녹색 변경이 되지않았는데 화면사이즈가 768사이즈에서는 적용이 되었습니다.
#subscribeMessage, #subscribeMessage.is-success, #subscribeButton:disabled
상단 부분을 @media밖으로 보내서 화면크기가 768보다 클때도 적용되게 수정했습니다.

# 4주차 반응형 수정 기록

## 1. 확인한 문제
390px 작은 화면에서 메뉴, 기능 카드, 이메일 폼이 좁아 보였습니다.
이메일 폼은 손가락으로 선택할 수 있는 범위를 확보해야할 필요성이 있습니다.

## 2. 수정한 내용
- viewport 메타 태그를 추가했습니다.
- 콘텐츠에 width와 max-width를 함께 사용했습니다.
- 기능 카드 목록을 반응형 Grid로 변경하여 카드 수량이 늘었을때 1열에 맞게 세워지도록 합니다.
- 768px 이하에서 메뉴, 카드, 폼을 한 열로 구성했습니다.

## 3. 달라진 점
- 기본 페이지에서 너비를 줄였을때 확대하지 않아도 내용을 읽을 수 있습니다.
- 가로로 스크롤이 길어지는 이슈를 세로로 깔끔하게 볼 수 있도록 했습니다.

## 4. 확인할 화면 너비
1100px / 769px / 768px / 390px
개발자 모드 화면에서 확인했습니다.