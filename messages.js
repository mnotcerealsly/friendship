/*
 * 편집용 데이터 파일. 이 파일의 대사, 제목, 발신자, 시각은 모두 임시 예시입니다.
 * 실제 캐릭터 설정이나 사건으로 확정된 정보가 아닙니다.
 * 자막 시간을 바꾸려면 durationMs의 숫자(밀리초)를 수정하세요.
 * 메시지를 3개로 줄이려면 마지막 객체 하나를 삭제하면 됩니다.
 */
window.VOICEMAIL_DATA = [
  {
    id: 'vm-01', label: 'MESSAGE 01', sender: 'UNKNOWN', receivedAt: '—',
    captions: [
      { text: '첫 번째 메시지가 재생됩니다.', durationMs: 1850 },
      { text: '실제 제이슨·댄의 대사는 이곳에 나중에 넣으면 돼.', durationMs: 3200 },
      { text: '소리는 없지만 자막이 차례로 나타났다가 사라집니다.', durationMs: 3000 }
    ]
  },
  {
    id: 'vm-02', label: 'MESSAGE 02', sender: 'UNKNOWN', receivedAt: '—',
    captions: [
      { text: '두 번째 메시지입니다.', durationMs: 1900 },
      { text: '방향키와 OK를 누르는 방식으로만 선택할 수 있습니다.', durationMs: 3000 }
    ]
  },
  {
    id: 'vm-03', label: 'MESSAGE 03', sender: 'UNKNOWN', receivedAt: '—',
    captions: [
      { text: '메시지별로 자막 구간을 여러 개 지정할 수 있어요.', durationMs: 2850 },
      { text: '이것도 아직 시연용 문구입니다.', durationMs: 2200 }
    ]
  },
  {
    id: 'vm-04', label: 'MESSAGE 04', sender: 'UNKNOWN', receivedAt: '—',
    captions: [
      { text: '네 번째 메시지까지 작동하는지 확인해 봐요.', durationMs: 2600 },
      { text: '최종본에서는 메시지를 세 개로 줄여도 됩니다.', durationMs: 2750 }
    ]
  }
];
