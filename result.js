// 결과 화면(result.html)에 보이는 문구: 이 파일만 고치면 결과 화면에 반영됩니다.
// 문구는 큰따옴표(" ") 안에 씁니다. 문구 안에 큰따옴표가 필요하면 \" 로 쓰거나 “ ” 같은 둥근 따옴표를 쓰세요.
var RESULT_TEXT = {
 
  // 화면 맨 위 제목 줄
  heading: "나의 교육양태 지향 유형(결과)",
  detailOpen: "상세 결과 확인",
  detailClose: "상세 결과 닫기",
 
  // 유형별 영문 이름(name)과 짧은 설명(summary)
  types: {
    EX:  { name: "Extrinsic-Oriented Educational Activities",
           summary: "교육활동을 통해 입시, 승진, 수입, 타인의 인정 등 교육 바깥의 보상을 얻는 것을 중요시하는 경향이 있습니다. 그러나 교육활동은 보상을 얻는 수단일 뿐만 아니라, 한 분야에서의 탁월성을 키워 주고 우리가 일상을 보람있고 즐겁게 살아가도록 해줄 수도 있습니다. 교육활동을 통해 필요한 보상을 얻으면서도 관심 분야에서 탁월성을 얻고 일상이 보람있고 즐거워진다면 더 좋지 않을까요?" },
    EA:  { name: "Arete-Oriented Educational Activities",
           summary: "교육활동을 통해 한 분야에서의 탁월성을 얻는 것을 중요시하는 경향이 있습니다. 그러나 교육활동은 품위의 개선뿐만 아니라, 우리가 일상을 보람있고 즐겁게 살아가도록 해줄 수도 있습니다. 교육활동을 통해 관심 분야에서 탁월성을 얻고 교육을 통해 일상이 보람있고 즐거워진다면 더 좋지 않을까요?" },
    EE:  { name: "Intrinsic-Oriented Educational Activities",
           summary: "누군가를 스승으로 하여 상구활동하거나 누군가를 제자로 삼아 하화활동하는 일 그 자체의 보람과 즐거움을 중요시하는 경향이 있습니다. 그러나 교육활동은 일상을 보람있고 즐겁게 해줄 뿐만 아니라, 한 분야에서 더 높은 품위와 탁월성에 이르도록 해줄 수도 있습니다. 교육활동 그 자체를 즐기면서 관심 분야에서 탁월성까지 얻는다면 더 좋지 않을까요?" },
    EXA: { name: "Extrinsic–Arete Balanced Educational Activities",
           summary: "교육활동을 통해 교육 바깥의 보상과 한 분야에서의 탁월성을 함께 얻는 것을 중요시하는 경향이 있습니다. 그러나 교육활동은 우리가 일상을 보람있고 즐겁게 살아가도록 해줄 수도 있습니다. 교육활동을 통해 보상과 탁월성을 얻으면서 일상도 보람있고 즐거워진다면 더 좋지 않을까요?" },
    EAE: { name: "Arete–Intrinsic Balanced Educational Activities",
           summary: "교육활동을 통해 한 분야에서의 탁월성을 얻는 것과 활동 그 자체의 보람과 즐거움을 함께 중요시하는 경향이 있습니다. 이는 교육활동이 본래 지닌 두 가지 가치를 고르게 바라보는 것입니다. 앞으로도 교육활동을 통해 관심 분야에서 탁월성을 얻고 일상이 보람있고 즐거워진다면 더 좋지 않을까요?" },
    EXE: { name: "Extrinsic–Intrinsic Balanced Educational Activities",
           summary: "교육활동을 통해 교육 바깥의 보상을 얻는 것과 활동 그 자체의 보람과 즐거움을 함께 중요시하는 경향이 있습니다. 그러나 교육활동은 한 분야에서 더 높은 품위와 탁월성에 이르도록 해줄 수도 있습니다. 교육활동을 즐기면서 관심 분야에서 탁월성까지 얻는다면 더 좋지 않을까요?" },
    EB:  { name: "Extrinsic–Arete–Intrinsic Balanced Educational Activities",
           summary: "교육 바깥의 보상, 한 분야에서의 탁월성, 활동 그 자체의 보람과 즐거움을 고르게 중요시하는 경향이 있습니다. 다만 보상은 교육활동 바깥에서 오는 것이어서, 그쪽에 마음이 쏠리면 교육활동 자체의 가치가 가려질 수 있습니다. 교육활동을 통해 탁월성을 얻고 일상이 보람있고 즐거워지는 데 조금 더 마음을 둔다면 더 좋지 않을까요?" }
  },
 
  // 판정 불가일 때
  invalidMessage: "응답 가운데 서로 일관되지 않은 부분이 있어 유형을 판정하지 않았습니다. 검사를 다시 수행하시려면 아래의 재검사 버튼을 눌러주세요.",
  retest: "재검사 실시",
 
  // 상세 결과 막대: 위에서부터 차례대로 여섯 줄
  //   left / right: 막대 위 왼쪽·오른쪽에 보이는 이름
  //   situation: 막대 아래 설명의 첫머리
  rows: [
    { left: "EX", right: "EA",       situation: "상구활동을 할 때" },   // 이야기 2, 5
    { left: "EX", right: "EE(상구)", situation: "상구활동을 할 때" },   // 이야기 1
    { left: "EX", right: "EE(하화)", situation: "하화활동을 할 때" },   // 이야기 4
    { left: "EA", right: "EE(상구)", situation: "상구활동을 할 때" },   // 이야기 3
    { left: "EA", right: "EE(하화)", situation: "하화활동을 할 때" },   // 이야기 6
    { left: "EE(상구)", right: "EE(하화)", situation: "활동 그 자체의 즐거움 가운데서는" }   // 이야기 7 (막대 아래에 참고 문구를 넣으려면 note: "..." 를 추가)
  ],

  // 막대 안에 보이는 이름 (막대가 넓으면 "이름(60%)"으로 표시)
  barNames: { EX: "EX", EA: "EA", EE: "EE", SG: "상구", HH: "하화" },
 
  // 막대 아래 설명에 들어가는 각 양태의 표현
  // (아래 문장 틀이 "~과", "~을"을 붙이므로, 받침으로 끝나는 말로 써 주세요)
  aims: {
    EX: "교육 바깥에서 얻는 보상",
    EA: "가장 높은 품위에 이르는 것",
    EE: "활동 그 자체에서 얻는 즐거움",
    SG: "누군가를 스승으로 하여 상구활동하는 즐거움",
    HH: "누군가를 제자로 삼아 하화활동하는 즐거움"
  },
 
  // 막대 아래 설명의 문장 틀
  //   {상황}: rows의 situation, {큰쪽}: 비율이 큰 양태의 표현, {작은쪽}: 비율이 작은 양태의 표현
  rowSentence: {
    similar:  "{상황} {큰쪽}과 {작은쪽}을 비슷한 비중으로 중요하게 여깁니다.",   // 큰 쪽이 similarMax % 이하일 때
    more:     "{상황} {작은쪽}보다 {큰쪽}을 더 중요하게 여깁니다.",
    muchMore: "{상황} {작은쪽}보다 {큰쪽}을 훨씬 더 중요하게 여깁니다.",       // 큰 쪽이 muchFrom % 이상일 때
    none:     "이 부분에서는 두 교육양태에 해당하는 고려사항을 고르지 않았습니다."
  },
  similarMax: 60,   // 상구·하화 문장(leanSentence)도 이 기준을 함께 씁니다.
  muchFrom: 80,
  noAnswerBar: "해당 응답 없음",

  // 상구·하화 비중 문장(이야기 7, 점수 체계와 무관한 해설용): 아래 유형(leanTypes)일 때 유형 설명(summary)의 첫 문장 바로 뒤에 들어갑니다.
  //   EE, EAE, EXE, EB는 내재교육(EE)이 포함된 유형입니다.
  //   이야기 7에서 상구 쪽 비율이 similarMax % 이하(하화 쪽도 마찬가지)이면 similar,
  //   그보다 상구가 크면 sanggu, 하화가 크면 hahwa를 씁니다. 빈 문자열("")이면 붙이지 않습니다.
  leanTypes: ["EE", "EAE", "EXE", "EB"],
  leanSentence: {
    sanggu:  "특히 그 즐거움 가운데서도, 누군가를 제자로 삼아 하는 하화활동보다 누군가를 스승으로 하여 하는 상구활동에 더 큰 비중을 둡니다.",
    hahwa:   "특히 그 즐거움 가운데서도, 누군가를 스승으로 하여 하는 상구활동보다 누군가를 제자로 삼아 하는 하화활동에 더 큰 비중을 둡니다.",
    similar: "그 즐거움 가운데서는 상구활동과 하화활동에 비슷한 비중을 둡니다."
  },
 
  // 결과 저장(구글 시트 sheet_result)
  // saveEndpoint: 결과 저장용 Apps Script 웹 앱 주소(…/exec)를 따옴표 안에 붙여 넣으세요. 비워 두면 저장하지 않습니다.
  saveEndpoint: "https://script.google.com/macros/s/AKfycbxPr_9_gMv0xq5Y3b6A-3EXcZqhJSu8ewJlRvDDpitbs9cv8jtun5gYVe4dw12s2EvY/exec",
  saveTimeout: 20,        // 저장 응답을 기다리는 최대 시간(초)
  calcMinSeconds: 2.5,    // 결과 산출 중 화면을 보여 주는 최소 시간(초)
  calcTitle: "결과를 산출하고 있습니다",
  calcSteps: ["응답을 정리하는 중입니다…", "교육양태 지수를 계산하는 중입니다…", "결과를 저장하는 중입니다…"],
  saveFail: "결과를 저장하지 못했습니다. 인터넷 연결을 확인하신 뒤 다시 시도해 주세요.",
  saveRetry: "다시 시도",
  saveSkip: "저장하지 않고 결과 보기",

  // E-mail
  // mailEndpoint: Apps Script 웹 앱 주소(https://script.google.com/macros/s/.../exec)를 따옴표 안에 붙여 넣으세요.
  //   비워 두면 보내기를 눌러도 mailNotReady 문구만 보입니다.
  mailEndpoint: "https://script.google.com/macros/s/AKfycbzm_Jr2D_FK2GJyRtkQ0DAPL6rf7zU7Fu0pvHU2QsV9Uygu9Pu_xRVxfuXLiETcMCIa/exec",
  mailDetailTitle: "상세 결과",
  mailSending: "결과를 보내는 중입니다…",
  mailDone: "결과를 보냈습니다. 메일함(또는 스팸함)을 확인해 주세요.",
  mailOk: "확인",   // 보낸 뒤 나오는 확인 버튼
  // 하루 발송 한도(약 100통)를 넘었을 때. {시각}: 다시 보낼 수 있을 것으로 예상되는 시각(추정)
  mailQuota: "오늘 보낼 수 있는 메일 수를 모두 사용하여 지금은 보낼 수 없습니다. {시각} 이후에 다시 시도해 주세요(예상 시각). 그동안 아래 버튼으로 결과를 PDF로 저장하실 수 있습니다.",
  mailQuotaUnknown: "오늘 보낼 수 있는 메일 수를 모두 사용하여 지금은 보낼 수 없습니다. 내일 다시 시도해 주세요. 그동안 아래 버튼으로 결과를 PDF로 저장하실 수 있습니다.",
  // 한도 초과 때 나오는 PDF 저장 버튼
  pdfButton: "PDF로 저장",
  pdfMaking: "PDF를 만드는 중입니다…",
  pdfFail: "PDF를 만들지 못했습니다. 결과 화면을 캡처하여 보관해 주세요.",
  pdfFileName: "EMTC_result_{날짜}.pdf",   // 파일 이름은 영문으로 두는 것이 안전합니다(한글이면 일부 브라우저에서 "download"로 저장됨)
  mailFail: "전송하지 못했습니다. 주소를 확인하신 뒤 잠시 후 다시 시도해 주세요.",
  mailButton: "E-mail로 결과 전송",
  mailTitle: "E-mail로 결과 받기",
  mailGuide: "검사 결과를 받을 이메일 주소를 입력해 주세요.",
  mailPlaceholder: "example@email.com",
  mailAgree: "결과 발송을 위해 이메일 주소를 수집·이용하는 데 동의합니다. 이메일 주소는 검사 응답과 분리하여 다루며, 결과를 발송한 즉시 파기합니다.",
  mailCancel: "닫기",
  mailSend: "보내기",
  mailNotReady: "이메일 전송 기능은 준비 중입니다."
};
 