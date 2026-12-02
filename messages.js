/*
 * 모든 대사와 메시지 정보는 기능 확인용 임시 예시입니다.
 * 정식 설정의 과거 사건, 발신자, 수신자를 확정하지 않습니다.
 * 실제 원고를 정한 후 이 파일에서만 교체하세요.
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
window.SMS_DATA = [
  {id:'sms-01',label:'MESSAGE 01',from:'UNKNOWN',text:'문자메시지 내용은 아직 준비 중입니다.'},
  {id:'sms-02',label:'MESSAGE 02',from:'UNKNOWN',text:'이 영역에는 확정된 원고만 넣습니다.'}
];
