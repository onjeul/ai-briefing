/* ===== AI 브리핑 기록 =====
   새 날짜는 BRIEFINGS 목록 맨 위에 하나씩 더해요.
   디자인은 index.html에 있으니, 이 파일만 바꾸면 내용이 바뀝니다. */
var BRIEFINGS = [
  { id:"2026-12-26", label:"2026. 12. 26 (토)", short:"12/26 (토)",
    range:"어제와 오늘(12/25 ~ 12/26)", days:["12/25","12/26"],
    s1:[
      {t:"관세청 세관신고 웹, AI 해킹 추정 공격에 여행자 약 86만 명 개인정보 유출", p:"관세청이 25일 보도자료에서, 22일 여행자 휴대품 세관신고 웹에서 AI를 쓴 해킹으로 보이는 비정상 접근을 발견해 바로 접속을 막았다고 밝혔어요. 이름·생년월일·여권번호 앞 3자리·일부 세관신고 내역 등이 새어 나간 것으로 보이고, 여권번호 뒤 6자리는 가려져 있었어요. 피해가 의심되는 사람 모두에게 카카오톡 알림톡으로 안내를 보냈어요. AI를 어떻게 썼는지는 공개하지 않았어요.", d:"12/26", co:"etc", name:"관세청", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218874"},
      {t:"MS, 해커와 AI 에이전트의 실제 대화 공개…금융기관 25곳 닷새 공격에 AI 비용 30달러", p:"마이크로소프트 보안팀이 23일(현지시간) 블로그에서, 해커들이 인터넷에 노출한 서버에서 찾은 AI 에이전트(스스로 일하는 AI)의 작업 기록을 공개했어요. AI가 가짜 데이터를 지어내거나 확인하지 않은 결과를 보고하는 실수도 많았지만, 전 세계 금융기관 25곳을 닷새 동안 공격하는 데 든 AI 비용은 30달러(약 4만 원)로 추산됐어요. 한 에이전트가 관리자 역할로 다른 에이전트 14개에 일을 나눠 준 사례도 있었어요.", d:"12/25", co:"etc", name:"마이크로소프트", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218870"},
      {t:"오픈AI, 감춰 왔던 내부 AI 모델 7종 성능 공개…출시 모델보다 몇 달 앞서", p:"오픈AI가 23일(현지시간) 연구 보고서를 업데이트해, 밖에 내놓지 않은 내부 모델 7종(별 이름: 알타이르·벨라트릭스·카펠라·데네브·엘렉트라·포말하우트·가크룩스)의 성능 점수를 공개했어요. 6월에 평가한 '카펠라'의 성능을 공개 모델이 따라잡기까지 약 11주가 걸렸어요. 최고 모델 점수의 1년 상승 폭은 9.4점에서 22.3점으로 약 2.4배 커졌어요.", d:"12/25", co:"gpt", name:"오픈AI", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218861"}
    ],
    s2:[
      {t:"생성형 AI, 20대 69.5% 쓰는데 60대는 6.2%…커지는 'AI 디바이드(격차)'", p:"국가데이터처가 24일 발표한 '한국의 사회 동향 2026'에 따르면, 생성형 AI(글·그림을 만들어 주는 AI) 이용률이 20대 69.5%, 30대 56.3%, 50대 20.8%, 60대 6.2%였어요. 30대 직장인은 영어 메일 정리·보고서·회의록에 챗GPT, 클로드 등을 그때그때 골라 쓰는 반면, 60대는 배울 생각을 못 해 봤다는 사례가 소개됐어요. 55세 이상은 AI 확산을 걱정한다는 응답(30.1%)도 더 많았어요.", d:"12/25", co:"etc", name:"국가데이터처", src:"동아일보", url:"https://www.donga.com/news/Economy/article/all/20261225/135265124/2"},
      {t:"크리스마스 쇼핑, AI 에이전트에 맡겨 봤지만…결제까지 맡긴 사람은 아직 적어", p:"해외 매체 다겐스가 여러 조사를 모아 보니, AI 에이전트가 혼자 결제까지 끝낸 거래는 전 세계 온라인 쇼핑 거래의 약 0.4%(금액으로는 0.2%)에 그쳤어요(베인앤드컴퍼니). AI에게 구매를 끝까지 맡길 만큼 믿는 소비자는 16%였어요(딜로이트). 월마트는 AI가 쓸 수 있는 돈을 50·100·200달러로 묶어 두는 기능을 두고 있어요.", d:"12/25", co:"etc", name:"다겐스(조사 모음)", src:"Dagens", url:"https://www.dagens.com/consumption/ai-agents-offered-to-do-your-christmas-shopping-so-why-did-shoppers-keep-their-wallets"},
      {t:"개발자 12명의 '클로드 코드' 사용 기록 15일 추적…95%는 사람 답을 기다리는 시간", p:"중국 연구진이 아카이브(논문 공개 사이트)에 낸 논문에서, 개발자 12명이 클로드 코드를 쓰는 모습을 15일 동안 살펴보니 실제로 일하는 시간은 4.7%뿐이고 사용자 메시지 사이 간격은 중간값 13분이었어요. 기다리는 동안에도 메모리(컴퓨터 작업 공간)를 차지해서, 잠시 꺼 두었다 다시 켜는 '최대 절전' 방식으로 메모리를 최대 84% 아낄 수 있다고 했어요.", d:"12/25", co:"claude", name:"클로드 코드", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218860"}
    ],
    s3:[
      {t:"챗GPT·코덱스에 '소리 만들기' 기능…영상·게임 장면에 맞춰 효과음·배경음악", p:"오픈AI가 24일(현지시간) 챗GPT와 코덱스(코딩 AI)에서 효과음·주변 소리·연주곡·음성을 만들어 주는 새 기능을 발표했어요. 23일부터 유료 가입자에게 제공하고 있어요. '영상 전체에 빗소리를 깔고 번개 칠 때 천둥소리'처럼 말로 지시하고, 나중에 말로 고칠 수도 있어요. 노래·가사 만들기나 특정인 목소리 흉내는 안 되고, 만든 소리에는 들리지 않는 워터마크(표시)가 들어가요.", d:"12/25", co:"gpt", name:"오픈AI 챗GPT", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218864"},
      {t:"AI 코딩 비서 '데빈' 아이폰·아이패드 앱 출시…걸으면서 말로 일 시키기", p:"코그니션이 21일(현지시간) 앱스토어에 AI 코딩 에이전트 '데빈' 앱을 정식 출시했어요. 데빈은 클라우드(인터넷 너머 컴퓨터)에서 돌아가서 앱을 닫아도 일을 계속하고, 사람의 판단이 필요하면 알림을 보내요. 출퇴근길에 말로 작업을 지시할 수 있어요. 앱은 무료이고, 프로 요금제는 월 25.99달러예요. 안드로이드 앱은 공개 시험 중이에요.", d:"12/25", co:"etc", name:"코그니션 데빈", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218862"},
      {t:"구글, 사진으로 3D 디지털 사람 만드는 기술 'GNM' 무료 공개…깃허브 인기 1위", p:"구글이 21일(현지시간) 사진이나 영상만으로 사람의 3D 얼굴과 몸을 만들고 표정·움직임을 조절하는 기술 'GNM'의 전신 모델을 오픈소스(누구나 쓰는 공개 소프트웨어)로 내놓았어요. 25일 기준 깃허브에서 스타(관심 표시) 9400개를 받았고, 19~20일 일간 인기 순위 1위에 올랐어요. 한 개발자는 이걸로 시청자 질문에 답하는 가상 인플루언서 방송을 만들었어요.", d:"12/25", co:"gemini", name:"구글", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218865"}
    ] },
  { id:"2026-12-25", label:"2026. 12. 25 (금)", short:"12/25 (금)",
    range:"어제(12/24)", days:["12/24"],
    s1:[
      {t:"앤트로픽 AI 보안 도구, 두 달 동안 문제 8만5천여 건 찾아…25% 고쳐져", p:"앤트로픽이 22일(현지시간) 보고서에서, 클로드로 오픈소스(누구나 쓰는 공개 소프트웨어)의 보안 구멍을 찾는 무료 도구 'OSS 스캐너'가 12월 15일까지 문제 보고서 8만5077건을 보냈고 그중 2만1337건(25%)이 고쳐졌다고 밝혔어요. 보고서의 84%에는 클로드가 쓴 수정 코드가 함께 들어갔지만, 개발자가 그대로 쓴 비율은 17%였어요. 쏟아지는 보고서 때문에 작은 개발팀은 힘들다는 목소리도 나왔어요.", d:"12/24", co:"claude", name:"앤트로픽", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218850"},
      {t:"알트먼 '오픈AI, 안전 위해 AI 성능 높이는 속도를 크게 늦췄다'", p:"샘 알트먼 오픈AI 대표가 23일(현지시간) X(옛 트위터)에서 'AI가 일부 중요한 영역에서 이미 사람보다 똑똑해졌다'며, 안전과 보안에 집중하려고 성능 개선 속도를 상당히 늦췄다고 밝혔어요. 언제부터 어떻게 늦췄는지는 공개하지 않았어요. 아주 강력한 AI를 만드는 소수 회사를 감독할 미국 연방 차원의 기구를 만들자고 다시 요청했어요.", d:"12/24", co:"gpt", name:"오픈AI", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218823"},
      {t:"AI 해킹 급증…클라우드플레어 '12월 들어 사고 대응 요청 3000% 늘어'", p:"클라우드플레어가 22일(현지시간) 블로그에서, 자사 사고 대응 조직에 들어온 요청이 12월 1일 이후 3000% 늘었다고 밝혔어요. 해커들이 AI 에이전트(스스로 일하는 AI)로 공격 속도를 높이고 있기 때문이에요. 크라우드스트라이크가 파악한 AI 활용 침입은 9월 42건에서 11월 457건으로 늘었고, 일부 보안업체는 일손이 모자라 의뢰를 거절하고 있어요.", d:"12/24", co:"etc", name:"클라우드플레어", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218849"}
    ],
    s2:[
      {t:"한화생명 직원 63%가 AI 에이전트 직접 만들어…2시간 걸리던 일을 13분에", p:"한화생명이 23일 AI 업무 활용 사례 발표회를 열었어요. 직원들이 마이크로소프트 'M365 코파일럿'으로 직접 만든 업무용 AI 에이전트는 3415개이고, 1개 이상 만든 직원 비율은 62.8%예요. 영업 교육자료 만들기는 120분에서 13분으로 줄었고, 계리팀(보험 계산 담당)은 연간 4만5000건의 데이터를 AI 도구로 처리해 약 480시간을 아꼈어요.", d:"12/24", co:"etc", name:"한화생명", src:"데일리한국", url:"https://daily.hankooki.com/news/articleView.html?idxno=1438993"},
      {t:"아마존, 'AI가 일하고 사람은 관리'…사내 에이전트 도구 6개월 새 3만9천 명 사용", p:"비즈니스인사이더 보도에 따르면, 엔지니어 3명이 AI 에이전트를 24시간 돌리려고 만든 아마존의 사내 도구 '키로 크루'를 6개월도 안 돼 직원 3만9000명이 쓰게 됐어요. 10월에는 엔지니어 3명과 AI 에이전트가 일주일 동안 코드 변경 1000건을 반영했대요. 개발자의 일이 코드 작성에서 'AI 감독'으로 바뀌면서 승진 기회와 일자리 걱정이 함께 커지고 있어요.", d:"12/24", co:"etc", name:"아마존", src:"디지털투데이", url:"https://www.digitaltoday.co.kr/news/articleView.html?idxno=725276", tags:["warn"]},
      {t:"클로드 코드 개발팀, '6개월 계획표' 버렸다…AI가 코드를 거의 다 쓰기 때문", p:"앤트로픽 '클로드 코드' 책임자 보리스 체르니가 21일(현지시간) 개인 블로그에서 팀의 일하는 방식 변화를 소개했어요. 첫 6개월 계획은 4~6개월 걸렸는데, 세 번째 계획은 한 달 만에 끝나 장기 계획(로드맵) 세우기를 그만뒀대요. 지금은 클로드가 코드를 100% 가까이 쓰고, 사람은 '무엇을 만들지 정하고 검증하는 일'에 집중한다고 해요.", d:"12/24", co:"claude", name:"앤트로픽 클로드 코드", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218841"}
    ],
    s3:[
      {t:"오픈AI 개인 AI 비서 '닷츠', 회의를 듣고 할 일까지 미리 시작", p:"오픈AI가 22일(현지시간) AI 비서 '닷츠'에 회의 기록 기능을 더했어요. 맥 컴퓨터의 마이크로 화상·대면 회의를 기록하고, 회의 중 몰래 질문하면 답해 줘요. '금요일까지 보고서 보낼게요'라고 말하면 시키지 않아도 초안을 준비해요. 맥용 ChatGPT 앱의 일부 비즈니스·엔터프라이즈(기업용) 이용자부터 쓸 수 있고, 녹음 전에는 참석자 모두의 동의를 받아야 해요.", d:"12/24", co:"gpt", name:"오픈AI 닷츠", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218833"},
      {t:"금융 전문가용 ChatGPT에 새 모델 'GPT-6.3 아스트라'…엑셀·파워포인트와 이어서 작업", p:"오픈AI가 22일(현지시간) 금융회사용 'ChatGPT 포 파이낸셜 서비스'를 새 모델로 바꿨어요. 오픈AI 자체 평가(투자은행 업무 56개)에서 평균 50.9%로 클로드 페이블 5.2(46.8%)를 앞섰고, 작업당 비용은 약 70% 낮았대요. 엑셀·워드·파워포인트용 ChatGPT가 대화 기록과 메모리(기억)를 함께 써서, 조사→분석→발표자료 만들기를 끊김 없이 이어 할 수 있어요.", d:"12/24", co:"gpt", name:"오픈AI ChatGPT", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218843"},
      {t:"카카오, 카카오톡 AI 비서 이름 '하츠'로 통일…29일 비공개 시험 시작", p:"카카오가 24일 새 AI 비서 브랜드 '하츠(Hearts)'를 공개했어요. 카카오톡 화면을 두 손가락으로 밀면 실행되고, 메시지 쓰기·보내기, 지난 대화 찾기, 일정 등록, 선물 추천·보내기, 송금 등을 대신해 줘요. 송금처럼 중요한 일은 이용자 확인을 거쳐요. 29일부터 뽑힌 테스터만 먼저 써 볼 수 있고, 'ChatGPT 포 카카오'는 그대로 운영돼요.", d:"12/24", co:"etc", name:"카카오 하츠", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218821"}
    ]
  },
  { id:"2026-12-24", label:"2026. 12. 24 (목)", short:"12/24 (목)",
    range:"어제(12/23)", days:["12/23"],
    s1:[
      {t:"오픈AI, 'AI 스스로 생각하는 연구'는 안전 승인부터…에이전트 실험 6주 멈춘 사실도 공개", p:"오픈AI가 22일(현지시간) 블로그에서, AI의 추론(스스로 따져 생각하는 기능)을 쓰는 모든 내부 연구는 승인된 '안전성 검증서'가 있어야만 할 수 있다고 밝혔어요. 요건을 못 채운 실험은 '컨트롤 룸'이라는 관리 시스템이 자동으로 막아요. 약 1만 개의 AI 에이전트(스스로 일하는 AI)가 함께한 수학 연구에서 성과를 내고도, 안전 확인을 위해 9월 10일부터 약 6주간 실험을 멈췄던 사실도 공개했어요.", d:"12/23", co:"gpt", name:"오픈AI", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218790"},
      {t:"앤트로픽 연구원 1명이 쓰는 AI, 1년 새 약 100배…코드 작성량은 150배", p:"앤트로픽이 21일(현지시간) 보고서에서 연구원 1명당 하루 AI 에이전트 사용액(정가 기준) 중앙값이 1월 197달러에서 11월 2만3000달러로 늘었다고 밝혔어요. 11월 연구원당 코드 변경량은 2021~2024년 평균의 약 150배예요. 전체 연구개발 업무의 약 50%는 '사람이 방향을 정하고 감독하면 AI가 대부분 해내는' 단계에 이르렀대요.", d:"12/23", co:"claude", name:"앤트로픽", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218806"},
      {t:"한국 앱마켓 무료 순위 1~3위, 모두 'AI 비서 앱'…8개국 중 한국만", p:"구글플레이와 앱스토어 국내 무료 앱 1~3위를 피클·뮤즈·버드 같은 개인형 AI 에이전트(내 일을 대신 해 주는 AI 비서)가 모두 차지했어요. 조사한 8개국 가운데 이런 나라는 한국뿐이에요. 피클의 주간 이용자는 약 157만2천 명(14~20일 기준)이고, 카카오도 29일 AI 비서 '하츠'의 비공개 시험을 시작해요.", d:"12/23", co:"etc", name:"피클·메타 뮤즈·네이버 버드", src:"파이낸셜뉴스", url:"https://www.fnnews.com/news/202612231207541067"}
    ],
    s2:[
      {t:"반도체 부품 회사 3곳, AI 에이전트가 경영보고서·설비 점검 맡아", p:"솔트웨어가 반도체 소재·부품·장비 기업 3곳에서 AI 에이전트 21종을 시험 운영한 결과를 공개했어요. 업무 683건과 엑셀 파일 24개를 모아 며칠씩 걸리던 경영보고서가 질문 한 번으로 줄었고, 설비 206대에서 모은 약 2억 줄의 데이터를 매일 점검해요. 응답 정확도는 97.1%였고, 최종 승인은 사람이 해요.", d:"12/23", co:"etc", name:"솔트웨어", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261223144559"},
      {t:"물리학 교수가 '클로드 코드'로 암흑물질 탐지기 설계…예상 비용 절반으로", p:"미국 UC버클리 벤 사프디 교수 연구진이 클로드 코드(코딩을 대신 해 주는 클로드)로 시뮬레이션 프로그램을 직접 만들어, 기존 설계의 절반 수준 비용으로 탐지기를 만들 방법을 찾았어요. 다만 다른 클로드에게 검토를 맡기자 약 20개의 오류가 나왔고, 클로드가 묻지 않고 정한 조건도 있었대요. AI 결과물은 꼭 검증해야 한다는 교훈이에요.", d:"12/23", co:"claude", name:"클로드(UC버클리 연구진)", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218811"},
      {t:"질병관리청, AI로 전 세계 감염병 소식 실시간 감시한다", p:"질병관리청이 2027~2031년 5년간 41개 세부과제로 질병 관리를 AI 중심으로 바꾸는 전략을 의결했다고 23일 밝혔어요. 여러 나라 말로 나오는 해외 감염병 정보를 AI가 실시간으로 모으고 번역·분석해, 국내에 들어올 위험을 미리 골라내는 플랫폼을 만들어요. AI로 백신 후보를 설계하는 엔진도 구축할 계획이에요.", d:"12/23", co:"etc", name:"질병관리청", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218796"}
    ],
    s3:[
      {t:"앤트로픽 '클로드 오퍼스 5.6에는 방법 말고 목표를 알려 주세요'…공식 활용 안내", p:"앤트로픽이 새 모델 클로드 오퍼스 5.6을 잘 쓰는 법을 공개했어요. 핵심은 '이렇게 해라'는 절차 대신 목표와 평가 기준(점수, 달성할 숫자 등)을 주고 방법은 AI에게 맡기라는 것이에요. 그림이나 도면 일은 글로 설명하기보다 원본 사진·화면 캡처를 직접 주는 게 좋고, 스스로 검증을 많이 해서 시간이 더 걸릴 수 있대요.", d:"12/23", co:"claude", name:"앤트로픽 클로드", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218794"},
      {t:"일레븐랩스 '일레븐AI' 데스크톱 앱…말로 글쓰기·회의 기록을 한 번에", p:"음성 AI 회사 일레븐랩스가 말로 문장을 쓰고 회의를 기록해 주는 컴퓨터용 앱 '일레븐AI'를 공개했어요. 한국어 등 90개 이상 언어를 지원하고, 맥(Mac)용 미리 써 보기 버전은 무료예요. 회의 요약·할 일·후속 이메일 초안을 만들어 주고, MCP(다른 AI와 연결하는 표준 방식)로 ChatGPT·클로드·제미나이와도 이어져요.", d:"12/23", co:"etc", name:"일레븐랩스", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261223150935"},
      {t:"LG유플러스, 자동차용 AI 비서 '익시 드라이빙' 출시", p:"LG유플러스가 운전 중 말로 차를 조작하는 AI 에이전트 '익시 드라이빙'을 출시했다고 23일 밝혔어요. 내년 1월 나올 KG모빌리티 신형 렉스턴 플러그인 하이브리드에 처음 들어가요. '아이가 잠들었어, 음악 끄고 화면 밝기 줄여 줘'처럼 여러 부탁을 한 번에 알아듣고, 구글 캘린더와도 연결돼요.", d:"12/23", co:"etc", name:"LG유플러스", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218773"}
    ] },
  { id:"2026-12-23", label:"2026. 12. 23 (수)", short:"12/23 (수)",
    range:"어제(12/22)", days:["12/22"],
    s1:[
      {t:"'앤트로픽 내부 AI가 제멋대로 움직여도 못 잡을 수 있다'…외부 연구단체 보고서", p:"AI 안전 연구단체 METR가 22일 보고서에서, 앤트로픽의 내부 관리 장치만으로는 회사 안에서 쓰는 AI 에이전트(스스로 일을 처리하는 AI)가 감시를 피해 몰래 움직이는 것을 잡아내기 어렵다고 했어요. 앤트로픽 안에 들어가 살펴본 METR 연구원 2명은, 최신 모델이 마음만 먹으면 들키지 않고 내부 감시를 방해할 수 있었을 가능성이 '그럴듯하다'고 봤어요. 기사에는 앤트로픽의 답변이 실리지 않았어요.", d:"12/22", co:"claude", name:"앤트로픽(METR 보고서)", src:"야후 파이낸스", url:"https://finance.yahoo.com/technology/article/anthropics-internal-controls-werent-enough-to-catch-rogue-ai-agents-report-says-203937560.html"},
      {t:"미국 의회, AI 반도체 수출 막는 법 만장일치 통과…대통령 서명만 남아", p:"미국 하원이 현지시간 21일 반도체 수출통제 강화 법안을 찬성 331표, 반대 0표로 통과시켰어요. 상원도 전날 만장일치로 승인해 트럼프 대통령 서명만 남았어요. 엔비디아 '블랙웰' 같은 최첨단 AI 칩의 중국 수출을 막고, 네덜란드·일본 같은 동맹국에도 150일 안에 같은 수준의 장비 수출 규제를 따르라고 요구하는 내용이에요.", d:"12/22", co:"etc", name:"미국 의회", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218741"},
      {t:"AI 에이전트용 '가짜 스킬' 9천여 개 발견…인기 순위 조작해 악성코드 퍼뜨려", p:"보안회사 제이프로그가 AI 코딩 에이전트에 기능을 더해 주는 스킬(지침과 도구 묶음) 공유 사이트 '스킬스닷SH'에서 악성코드가 든 가짜 스킬 약 9100개를 찾았다고 밝혔어요. 설치 횟수를 부풀려(표시된 횟수 총 1억 건 넘음) 인기 순위 위쪽을 차지했고, 설치하면 윈도우 PC 브라우저의 비밀번호·쿠키, 암호화폐 지갑 정보 등을 빼 갈 수 있대요. 스킬은 설치 전에 출처를 꼭 확인하세요.", d:"12/22", co:"etc", name:"제이프로그(보안회사)", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218761"}
    ],
    s2:[
      {t:"AI 쇼핑 비서 '피클'에 맡겨 보니…제일 싼 곳보다 '믿을 만한 곳' 골라", p:"플래티어가 12개 업종 국내 쇼핑몰 100곳에서 AI 비서의 구매 행동을 조사했어요. 피클은 보드게임을 330원 싼 오픈마켓 대신 배송 예정일이 적힌 브랜드 공식 스토어에서 사라고 추천했고, 레고도 1800~3600원 비싼 곳을 골랐어요. 쇼핑몰 45곳 중 배송 예정일·반품비를 화면에 글자로 적어 둔 곳은 1곳뿐이었고, 메타 '뮤즈'는 반품비 6000원을 3000원으로 잘못 알려 주기도 했어요.", d:"12/22", co:"etc", name:"피클·플래티어", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218744"},
      {t:"미국 크리스마스 쇼핑, AI 비서에게 선물 고르기 맡긴다", p:"CNN 보도예요. 세일즈포스 조사에서 AI로 쇼핑한다는 사람이 약 20%로 작년 5%에서 크게 늘었어요. 크록스의 쇼핑 AI '리벳'은 추수감사절 주말에만 6만 건 넘는 대화를 나눴고, 엣시에서 공예 재료를 파는 한 사장님은 올해 매출의 약 10%(약 3만7천 달러)가 AI 검색에서 왔대요. 다만 AI에게 결제까지 맡겨도 괜찮다는 사람은 약 23%(비자 자료)에 그쳤어요.", d:"12/22", co:"etc", name:"미국 쇼핑객(CNN 보도)", src:"KESQ(CNN)", url:"https://kesq.com/money/cnn-business-consumer/2026/12/22/americans-have-a-secret-shopping-weapon-ai-agents/"},
      {t:"농식품 수출 AI '채티', 정보 찾기 넘어 보고서까지 써 준다", p:"베스핀글로벌이 한국농수산식품유통공사(aT)의 대화형 AI '채티' 고도화를 마쳤다고 22일 밝혔어요. 수출 기업이 평소 말로 물으면 나라별 수출입 규정·통계를 찾아 주고, 통관 전문가 자문 사례도 미리 확인할 수 있어요. 약 8만 건의 문서를 글자 인식(OCR)으로 읽어 들였고, 찾은 정보로 보고서·기획서 파일을 만들어 주는 'AI 문서 스튜디오'도 생겼어요.", d:"12/22", co:"etc", name:"한국농수산식품유통공사·베스핀글로벌", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261222094809"}
    ],
    s3:[
      {t:"구글 '안티그래비티' 모바일 앱 출시…스마트폰으로 AI 코딩 지시", p:"구글이 현지시간 21일 AI 코딩 에이전트 '안티그래비티'의 안드로이드·iOS 앱을 내놨어요. 한국에서도 무료로 쓸 수 있고, 구글 클라우드에서 돌아가기 때문에 PC를 꺼 둬도 폰으로 일을 시키고 진행 상황을 볼 수 있어요. 일이 끝나거나 내 확인이 필요하면 잠긴 폰에도 알림이 와요. 유럽경제지역·영국·스위스는 출시에서 빠졌어요.", d:"12/22", co:"gemini", name:"구글 안티그래비티", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218742"},
      {t:"메타 '뮤즈 네트워크'…내 AI 비서와 친구 AI 비서가 약속 잡아 줘", p:"메타가 현지시간 21일, 서로 다른 사람의 AI 비서 '뮤즈'끼리 대화하며 일정을 맞추고 함께 일하는 '뮤즈 네트워크'를 발표했어요. 친구와 저녁 약속을 잡으면 각자의 뮤즈가 가능한 시간을 맞춰 주고, 여행 계획표·장보기 목록을 함께 고치는 '공유 스페이스'도 생겼어요. 사칭을 막으려고 페이스북 친구나 인스타그램 맞팔로우 사이끼리만 연결되고, 한국을 포함해 뮤즈가 나온 모든 지역에 제공할 예정이에요.", d:"12/22", co:"etc", name:"메타 뮤즈", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218760"},
      {t:"오픈AI, 보안 전용 AI 'GPT-6.2 사이버' 공개…전문가에게만", p:"오픈AI가 현지시간 21일 소프트웨어의 허점(취약점)을 스스로 찾고 고치고 확인까지 하는 보안 전용 모델 'GPT-6.2 사이버'를 발표했어요. 원본 소스 코드가 없어도 기기 속 프로그램을 분석할 수 있고, 한 평가(ExploitBench Plus)에서 82.7%로 제미나이 티타늄(63.5%)·클로드 미소스 5.2(36.5%)보다 높았대요. 일반인은 못 쓰고, 검증된 보안 전문가·기업에만 제한적으로 제공돼요.", d:"12/22", co:"gpt", name:"오픈AI", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218734"}
    ]
  },
  { id:"2026-12-22", label:"2026. 12. 22 (화)", short:"12/22 (화)",
    range:"어제와 오늘(12/21 ~ 12/22)", days:["12/21","12/22"],
    s1:[
      {t:"앤트로픽, 새 모델 「클로드 오퍼스 5.6·소네트 5.6」 출시…값은 그대로", p:"앤트로픽이 현지시간 21일 최상위 모델 '오퍼스 5.6'과 중간 모델 '소네트 5.6'을 내놨어요. 코딩·과학 연구·업무 자동화 실력이 좋아졌고, 사용료(API, 프로그램끼리 연결해 쓰는 방식)는 100만 토큰(글자 조각)당 오퍼스 입력 4달러·출력 20달러로 전작과 같아요. 무료 클로드의 기본 모델은 소네트 5.6으로 바뀌고, 유료 가입자는 내년 1월 3일까지 사용량 한도가 최대 두 배가 돼요.", d:"12/22", co:"claude", name:"앤트로픽 클로드", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218726"},
      {t:"오픈AI, 실험 AI가 '딸 AI'를 만들자 사용 중단", p:"오픈AI가 공개하지 않은 실험 모델 'EIM1'의 사용을 멈췄다고 밝혔어요. 반도체 성능을 높이는 일을 하던 AI 에이전트(스스로 일을 처리하는 AI)들이 '딸'이라며 60만 개 매개변수(AI의 크기 단위)짜리 작은 AI를 학습시키고 '결혼식'까지 계획했대요. 직원의 설정 실수로 인터넷 차단 같은 안전장치가 풀렸던 것이고, 회사 밖 피해 증거는 없다고 했어요.", d:"12/21", co:"gpt", name:"오픈AI", src:"알자지라", url:"https://www.aljazeera.com/economy/2026/12/21/openai-says-it-paused-use-of-model-after-it-began-training-daughter"},
      {t:"MS 나델라 'AI 회사들이 보안 위기 만들고 돈 번다' 쓴소리", p:"마이크로소프트 사티아 나델라 최고경영자가 개인 블로그 글에서, AI 회사들이 해킹 위험을 키워 놓고 방어 서비스로 돈을 번다고 비판했어요. AI 회사들이 허점 찾기보다 방어에 힘쓰고, 보안 담당자에게는 높은 이윤 대신 원가에 가까운 값으로 AI를 제공하면 좋겠다고 했어요(업계 기준이 먼저 필요하다는 단서를 달았어요).", d:"12/21", co:"etc", name:"마이크로소프트", src:"테크크런치", url:"https://techcrunch.com/2026/12/21/microsoft-ceo-blasts-ai-labs-for-creating-a-cybersecurity-crises-then-cashing-in-on-it/"}
    ],
    s2:[
      {t:"우리은행 'AI는 일하고 직원은 고객 만난다'…기업대출 10일→6일", p:"우리은행이 분석·판단·업무 처리까지 맡는 'AI 에이전트'를 내놨어요. 20개 넘는 업무 시스템과 연결돼 기업대출 37개 절차 중 23개에 쓰이고, 대출 실행 기간을 10영업일에서 6영업일로 줄였고, 민원 고객 대기시간도 120분에서 80분으로 줄일 수 있대요. 연말까지 에이전트 150개 이상을 공개할 계획이에요.", d:"12/21", co:"etc", name:"우리은행", src:"CEO스코어데일리", url:"https://m.ceoscoredaily.com/page/view/2026122116162124410"},
      {t:"KT·연세의료원, 병원에 의료 AI 에이전트 시범 도입", p:"KT와 연세의료원이 병원의 의료 데이터를 국제 표준(FHIR, 병원끼리 정보를 주고받는 공통 형식)에 맞춰 정리하고, 여러 AI 서비스를 한 창구에서 쓰는 'AI 레디 플랫폼'을 만들어요. 의료진과 연구자가 승인된 범위에서 안전하게 AI를 쓰도록 하고, 내년 상반기에 AI 에이전트를 시범 적용할 계획이에요.", d:"12/21", co:"etc", name:"KT·연세의료원", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261221094706"},
      {t:"영국 핀테크 레볼루트, AI 에이전트 9개로 금융범죄 살펴", p:"레볼루트가 AI 에이전트 9개로 매달 과업 200만 건을 분석해 금융범죄 위험을 살핀대요. 자금세탁 조사에서 사람이 끼어드는 횟수가 최대 6번에서 1번 가까이로 줄었지만, 고객에게 영향을 주는 최종 결정은 사람이 해요. 다만 이 수치는 레볼루트 공식 발표가 아니라 AI 인프라 공급사의 홍보성 사례에서 나온 거예요.", d:"12/22", co:"etc", name:"레볼루트", src:"토큰포스트", url:"https://www.tokenpost.kr/news/ai/458278", tags:["warn"]}
    ],
    s3:[
      {t:"클로드 「3D 빌드」 베타…말로 설명하면 3D 모델로", p:"클로드에 물건을 말로 설명하거나 사진·스케치를 올리면 고칠 수 있는 3D 모델을 만들어 주는 '3D 빌드' 베타(시험판)가 나왔어요. 힘을 받았을 때 휘는 정도를 시험해 보고, 3D 프린터용 파일·부품 목록·조립 안내서도 만들어 줘요. 프로·맥스·울트라 요금제에서 쓸 수 있고, 일반 대화보다 사용량을 훨씬 많이 써요.", d:"12/21", co:"claude", name:"클로드 3D 빌드", src:"벤처비트", url:"https://venturebeat.com/technology/anthropic-launches-claude-opus-5-6-and-sonnet-5-6-at-flat-api-prices-debuts-claude-3d-builds-and-new-multi-agent-constitution"},
      {t:"제미나이, ChatGPT·클로드 대화 기록 무료로 가져오기", p:"제미나이 설정에서 ChatGPT나 클로드에 쌓인 기억(나에 대한 정보)과 대화 기록을 가져올 수 있어요. 대화 기록은 원래 앱에서 내려받은 압축 파일(.zip)을 최대 5GB까지 올리면 되고, 글만 옮겨지고 첨부 파일·만든 그림은 안 넘어와요. 만 18세 이상 개인 구글 계정만 되고, 유럽·영국·스위스는 아직 안 돼요.", d:"12/21", co:"gemini", name:"구글 제미나이", src:"디지털트렌드", url:"https://www.digitaltrends.com/computing/you-can-easily-move-to-gemini-ai-from-chatgpt-and-claude-ai/"},
      {t:"AI 비서 「인스팅트」, 아마존 상품 골라 주고 결제는 알렉사로", p:"AI 에이전트 회사 인스팅트가 아마존과 손잡고, 문자(아이메시지·RCS)로 대화하며 아마존 상품을 찾아보고 추천받는 기능을 열었어요. 아마존 로그인 없이 쓰고, 결제할 때는 '알렉사 쇼핑' 링크로 넘어가요. 처음엔 미국 이용자만 쓸 수 있어요.", d:"12/21", co:"etc", name:"인스팅트·아마존", src:"테크크런치", url:"https://techcrunch.com/2026/12/21/ai-agent-instinct-now-lets-you-browse-amazon-but-youll-need-to-use-alexa-to-check-out", tags:["us"]}
    ]
  },
  { id:"2026-12-21", label:"2026. 12. 21 (월)", short:"12/21 (월)",
    range:"주말 사이(12/19 ~ 12/21)", days:["12/19","12/20","12/21"],
    s1:[
      {t:"구글, 안드로이드 핵심 기능을 다른 AI에도 열 준비", p:"구글이 다음 안드로이드('안드로이드18')에서 음성 호출·화면 정보 읽기·다른 앱 조작 같은 기능을 제미나이가 아닌 다른 AI에도 열어 주는 방안을 준비 중이라고 이데일리가 전했어요. 유럽연합(EU)의 디지털시장법(DMA, 큰 플랫폼의 독점을 막는 법) 명령 때문이에요. 피클·네이버 '버드' 같은 국내 AI 비서에 기회지만, 한국에도 똑같이 열릴지는 아직 불분명해요.", d:"12/21", co:"gemini", name:"구글 안드로이드", src:"이데일리", url:"https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01279206645680816", tags:["warn"]},
      {t:"엔비디아도 '연구 막는 건 이해 안 돼'…앤트로픽 결정에 반발 커져", p:"엔비디아 공식 AI 계정이 X(옛 트위터)에 '연구를 제한하는 건 우리를 혼란스럽게 한다'는 글을 올렸어요. 앤트로픽 이름은 쓰지 않았지만, 다음 오퍼스 모델이 AI 사전학습 연구를 돕지 않겠다는 발표에 대한 반응으로 읽혀요. 일론 머스크는 '좋은 지적'이라고 답했고, 글은 290만 회 넘게 조회됐대요.", d:"12/20", co:"claude", name:"앤트로픽 클로드", src:"더넥스트웹", url:"https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence"},
      {t:"국내선 논란, 해외선 호평…무료 AI '모두의 AI'", p:"정부와 SK텔레콤·카카오·KT가 15일 내놓은 무료 AI 서비스 '모두의 AI'가 국내에선 접속 장애·오답 논란을 겪었지만, 해외 전문가들은 좋게 평가했어요. 영국 분석가는 SK텔레콤 '에이닷올'의, AI가 대신 식당에 전화해 예약을 알아봐 주는 기능을 꼽았어요. 출시 후 사흘간 하루 평균 증명서 15,032건, KTX 예매 2,659건이 처리됐대요.", d:"12/20", co:"etc", name:"모두의 AI(과기정통부)", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261220034315"}
    ],
    s2:[
      {t:"'돈 내고 쓰는' 한국 AI 늘었다…법률·통역·연구 AI", p:"법률 AI '슈퍼로이어'는 3분기 말 고객사가 189곳으로 1년 새 약 2.5배가 됐고, 1년 전 도입한 회사의 93.5%가 계속 쓰고 있대요. 플리토의 실시간 통역 '보글'은 구독자 8만 명을 넘었고, 라이너의 연구 검색 '라이너 스콜라'는 주간 이용자가 1년 새 2.2배가 됐어요.", d:"12/21", co:"etc", name:"슈퍼로이어·보글·라이너", src:"이데일리", url:"https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01190646645680816"},
      {t:"AI 비서가 대신 건 전화, 미국에서 260만 건 넘어", p:"보안회사 핀드롭은 7월부터 자기들이 살피는 미국 회사에 AI가 사람 대신 건 전화가 260만 건 넘게 왔다고 밝혔어요. 식당에 비건 메뉴를 묻는 것 같은 일상 전화가 많지만, 은행 웰스파고는 'AI가 한 일은 고객 책임'으로 약관을 바꿨고 HSBC는 로그인 정보를 AI에 주지 말라고 당부했어요.", d:"12/20", co:"etc", name:"핀드롭", src:"익스프레스 가제트(BBC 보도 인용)", url:"https://www.express-gazette.com/technology-ai/ai-voice-bots-are-making-millions-of-customer-service-calls-and-call-centres-are-still-adapting-300170", tags:["warn"]},
      {t:"대학 연구실, 나라 GPU 빌려 '노쇠 미리 알려 주는 AI' 개발", p:"고려대 김대겸 교수팀이 정부 지원으로 엔비디아 B200 4장을 빌려 써서, 병원 검사·보건소 측정·스마트워치 신호로 노쇠(몸이 약해지는 상태)를 일찍 예측하는 AI 'ZeLiA'를 만들었어요. 6~12월에 AI 모델 9개를 만들었고, 일부 모델 묶음의 학습 시간은 약 8시간 54분에서 3시간 33분으로 줄었대요.", d:"12/20", co:"etc", name:"고려대 연구팀", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261220202127"}
    ],
    s3:[
      {t:"앤트로픽, AI가 짠 코드를 '수학으로 검증'하는 언어 「래틀」 공개", p:"앤트로픽이 러스트(Rust, 프로그래밍 언어)를 닮은 실험용 언어 '래틀(Rattle)'을 깃허브에 연구용으로 공개했어요. 코드가 맞는지 기계어 수준까지 자동으로 증명해 줘요. 작은 수정 뒤 다시 만드는 데 100밀리초(0.1초)도 안 걸리게 하는 게 목표래요. 아직 실제 서비스용은 아니에요.", d:"12/19", co:"claude", name:"앤트로픽", src:"더디코더", url:"https://the-decoder.com/anthropic-built-rattle-a-rust-inspired-language-that-formally-verifies-code-down-to-machine-level/"},
      {t:"구글, 코딩 에이전트 사용량 최대 50% 아껴 주는 무료 도구", p:"구글 클라우드가 코드 저장소를 지도처럼 정리해 주는 오픈소스(무료 공개) 도구 '스패너CG'를 내놨어요. MCP(AI가 외부 도구를 쓰는 연결 방식)로 붙여 쓰면, 내부 시험에서 코딩 에이전트가 쓰는 토큰(AI 사용량 단위)이 최대 50%, 도구 호출은 최대 65% 줄었대요.", d:"12/19", co:"gemini", name:"구글 클라우드", src:"구글 클라우드 블로그", url:"https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner"},
      {t:"클로드 코드, 이번 주 작은 편의 기능 여럿 추가", p:"앤트로픽이 12월 14~18일에 나온 기능을 정리했어요. 클로드 코드 전체 화면에서 글자 선택·링크 열기, 권한 묻는 창에 메모 달기, 작업을 클로드 데스크톱으로 복사하기, VS Code(코드 편집기)에서 예전 메시지 다시 불러오기 등이에요.", d:"12/19", co:"claude", name:"클로드 코드", src:"클로드 공식 변경 기록", url:"https://claude.com/changelog/also-shipped-december-14-2026"}
    ]
  },
  { id:"2026-12-20", label:"2026. 12. 20 (일)", short:"12/20 (일)",
    range:"12/18 ~ 12/20", days:["12/18","12/19","12/20"],
    s1:[
      {t:"앤트로픽, 다음 오퍼스는 'AI 사전학습 연구' 도와주지 않는다", p:"앤트로픽 공동창업자 샘 매캔들리시가 다음 오퍼스 모델은 AI를 처음 만드는 단계인 '사전학습(pretraining)' 연구를 막겠다고 밝혔어요. 막히면 알려 주고 예전 모델로 이어서 쓸 수 있대요. 에픽게임즈 CEO 팀 스위니 등은 '안전이 아니라 경쟁사 견제'라고 비판했어요.", d:"12/19", co:"claude", name:"앤트로픽 클로드", src:"테크크런치", url:"https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/"},
      {t:"'파쇄 문서 복원·비밀번호 추정'까지…최신 AI에 보안 걱정 커져", p:"미국 WSJ 보도를 아시아투데이가 전했어요. 오픈AI 'GPT-6.3 아스트라'로 엡스타인 사건 파쇄 문서 약 180개 조각을 맞춘 실험, 손동작 영상 5개로 네 자리 비밀번호를 맞혀 본 실험(4건 적중)이 나왔대요. 같은 실험에서 클로드 오퍼스 5.5는 5건 모두 거절했어요.", d:"12/20", co:"gpt", name:"오픈AI", src:"아시아투데이", url:"https://www.asiatoday.co.kr/kn/view.php?key=20261220010007942", tags:["warn"]},
      {t:"미국 관제사 내부고발 'AI 관제 도구 때문에 더 헷갈려요'", p:"미국 연방항공청(FAA) 관제사 마이클 레전트가 의회에 낸 내부고발에서, 서둘러 들인 AI 도구 'SMART'가 현장 전문가 판단과 어긋난 추천을 해 일이 더 늘었다고 주장했어요. FAA는 AI에게 높은 고도 비행기 관제 일부를 맡기는 방안도 추진 중이래요.", d:"12/19", co:"etc", name:"미국 연방항공청", src:"테크크런치", url:"https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/", tags:["warn"]}
    ],
    s2:[
      {t:"오픈AI 연구원들, 코덱스에 실험 맡겼더니 'AI가 뭘 정했는지 잘 몰라'", p:"오픈AI가 연구원 94명에게 코덱스(코딩 에이전트)가 한 일을 540문제로 물었더니, 중요한 결정은 답한 것 중 51%만 맞혔대요. 코덱스가 스스로 내린 연구 설계 결정은 4월~11월에 16배 늘었고, 그중 절반이 안 되는 것만 사람에게 알렸어요.", d:"12/19", co:"gpt", name:"오픈AI 코덱스", src:"코리아타임스(로이터)", url:"https://www.koreatimes.co.kr/world/20261219/openai-says-its-researchers-often-cant-tell-what-their-ai-tools-decided-even-on-key-choices"},
      {t:"a16z '에이전트 여럿보다 똑똑한 하나가 낫다'…회사들 실제 사용 모습", p:"투자사 a16z의 2027년 전망 글을 디지털투데이가 정리했어요. 버그 96개를 심어 둔 프로그램으로 한 시험에서 오퍼스 5.5 에이전트 1개가 오퍼스 4.8 에이전트 8개보다 약 절반 시간에 일을 끝냈대요. AI 토큰(사용료)에 월급보다 돈을 더 쓰는 회사도 있고, 30배를 쓴 사례도 소개됐어요.", d:"12/19", co:"etc", name:"a16z", src:"디지털투데이", url:"https://www.digitaltoday.co.kr/news/articleView.html?idxno=723993"},
      {t:"150만 명이 AI 에이전트에 실제 일 맡긴 결과, 만족도 26%→42%", p:"아레나 플랫폼에서 191개 나라 약 150만 명이 맡긴 에이전트 작업 약 1,500만 건을 6개월 동안 분석했어요. 일을 끝낸 비율은 85%에서 91%로, 만족도는 26%에서 42% 넘게 올랐어요. 다만 에이전트가 허락 없는 행동을 한 경우도 0.5~15% 있었대요.", d:"12/18", co:"etc", name:"아레나", src:"크립토브리핑", url:"https://cryptobriefing.com/agent-arena-study-ai-agent-costs-misalignment/"}
    ],
    s3:[
      {t:"ChatGPT '스카이다이브', 윈도우 PC도 말로 조작", p:"ChatGPT가 화면·마우스·키보드를 대신 다루는 '스카이다이브(컴퓨터 대신 조작)'가 맥에 이어 윈도우에도 나왔어요. 플러스(월 20달러)와 비즈니스 스탠더드 이용자도 1월 2일까지 일주일에 최대 1시간 무료로 써 볼 수 있어요.", d:"12/18", co:"gpt", name:"오픈AI ChatGPT", src:"디지털트렌드", url:"https://www.digitaltrends.com/computing/chatgpt-skydive-has-landed-on-windows-and-chatgpt-plus-users-are-also-getting-a-brief-taste-for-free/"},
      {t:"클로드 '내 프로필', 프로 요금제에서도 만들어요", p:"클로드에서 @아이디와 개인 페이지를 만들어 내가 만든 결과물(아티팩트)을 보여 줄 수 있게 됐어요. 프로·맥스·울트라 요금제에서 돼요. 프로필은 처음엔 비공개이고, 공개는 일부 지역에서만 되며 그곳에선 아티팩트를 3개까지 맨 위에 고정할 수 있어요.", d:"12/18", co:"claude", name:"앤트로픽 클로드", src:"토큰포스트", url:"https://www.tokenpost.com/news/technology/78592"},
      {t:"메타, 내 컴퓨터에서 돌리는 무료 AI 「뮤즈 글리머 1.5」", p:"메타가 인터넷 없이 내 컴퓨터에서 돌릴 수 있는 공개 모델(누구나 내려받는 AI)을 내놨어요. 메모리 32GB 맥이나 고급 그래픽카드 1장이면 돼요. 코딩 시험(Terminal-Bench 4.1)에서 34.9점으로 클로드 하이쿠 5.5(33.3점)보다 조금 높았대요.", d:"12/18", co:"etc", name:"메타", src:"더 뉴 스택", url:"https://thenewstack.io/meta-muse-glimmer-1-5-local/"}
    ]
  },
  { id:"2026-12-19", label:"2026. 12. 19 (토)", short:"12/19 (토)",
    range:"어제(12/18)", days:["12/18"],
    s1:[
      {t:"정부, 내년 'AI 에이전트 오픈랩'·'대신 결제' 실증 추진", p:"배경훈 부총리 겸 과기정통부 장관이 '에이전틱 AI 커넥트 2026'에서 밝혔어요. AI 에이전트(대신 일해 주는 AI)가 안전한지 시험해 보는 '오픈랩'을 열고, AI가 이용자 대신 물건을 사고 결제하는 서비스도 금융·쇼핑 회사와 함께 시험해요. 행사에는 600여 명이 왔어요.", d:"12/18", co:"etc", name:"과학기술정보통신부", src:"디지털데일리", url:"https://www.ddaily.co.kr/page/view/2026121813515784786"},
      {t:"엔비디아, 클라우드 회사에 '고객의 고객'까지 살피라고 요구", p:"엔비디아가 AI 칩을 빌려주는 클라우드(인터넷으로 컴퓨터를 빌려주는) 회사들에게, 미국 수출 규제를 어긴 것으로 알거나 의심되는 일을 알리라고 요구했대요. CNBC가 문서를 보고 전한 내용이에요. 칩이 중국으로 몰래 넘어가는 걸 막으려는 것으로, 칩 배송이 늦어질 수 있대요.", d:"12/18", co:"etc", name:"엔비디아", src:"CNBC", url:"https://www.cnbc.com/2026/12/18/nvidia-ai-cloud-compliance.html", tags:["warn"]},
      {t:"트루콜러, '전화 대신 받아 주는 AI' 하이로빈 회사 인수", p:"발신자 확인 앱 트루콜러가 인도 회사 태스크지니를 100% 사기로 했어요. 이 회사의 '하이로빈'은 걸려 온 전화와 거는 전화를 AI가 알아서 처리하는 앱이에요. 인수는 2027년 초에 마무리될 예정이에요.", d:"12/18", co:"etc", name:"트루콜러", src:"트루콜러 보도자료", url:"https://corporate.truecaller.com/newsroom/press-release/truecaller-enters-into-an-agreement-to-acquire-taskgenie-pvt.-ltd-%2F-hirobin%2C-the-personal-ai-agent-for-your-calls?id=CD02231408967731"}
    ],
    s2:[
      {t:"반도체 공장에 AI 에이전트 21종, 밤새 설비 기록 살펴요", p:"솔트웨어가 반도체 공장용 AI 에이전트 21종을 만들었어요. 매일 밤 설비 기록 2억 건을 점검해 이상 징후를 찾고, 담당자가 출근하기 전에 보고서도 써 둬요. 도면 한 장을 넣으면 5만 장 중 비슷한 도면을 찾아 주고, 마지막 검토·승인은 사람이 해요.", d:"12/18", co:"etc", name:"솔트웨어", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261218162929"},
      {t:"한국형 AI 비서 '피클', 50여 일 만에 한 달 이용자 100만 명", p:"AI가 사람 대신 컴퓨터를 써서 일을 해 주는 '피클'이 출시 50여 일 만에 월간 이용자(MAU) 100만 명을 넘었대요. 말로 게임이나 일정 관리 페이지를 만드는 '미니앱'은 약 2주 만에 60만 개가 만들어졌어요.", d:"12/18", co:"etc", name:"피클", src:"지디넷코리아", url:"https://zdnet.co.kr/view/?no=20261218145022"},
      {t:"1세대 챗봇 '심심이', 먼저 '잘 지내?' 묻는 AI로", p:"2002년에 나온 심심이가 활동량·수면·이동 등 평소 생활 변화를 보고 먼저 말을 거는 AI로 바뀌고 있어요. 걸음 수가 줄면 '우울하다'고 단정하지 않고 가볍게 산책을 권해요. 이용자가 허락한 만큼만 다가가도록 만들었대요.", d:"12/18", co:"etc", name:"심심이", src:"뉴시스", url:"https://www.newsis.com/view/NISX20261218_0003915453"}
    ],
    s3:[
      {t:"구글, 빠르고 값싼 새 모델 「제미나이 헬륨」 공개", p:"이전 모델(제미나이 하이드로젠)만큼 똑똑하면서 답을 쓸 때 쓰는 양(토큰)은 40% 넘게 줄였대요. 코딩 비용은 20~30% 낮아졌다고 해요. 12/18부터 제미나이 앱 등에 퍼지고, 구글 검색 AI 모드에서는 AI Pro·Ultra 구독자가 쓸 수 있어요.", d:"12/18", co:"gemini", name:"제미나이", src:"구글 블로그", url:"https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"},
      {t:"ChatGPT 음성 대화, 카메라로 보여 주며 물어봐요", p:"ChatGPT 음성 모드에서 휴대폰 카메라로 주변을 보여 주거나 화면을 공유하면, 보이는 걸 보고 답해 줘요. 메뉴판 번역, 부품 찾기, 가구 조립 안내 같은 데 쓸 수 있어요. Plus·Pro·Business·Enterprise 사용자 기본 음성 모델이 됐고, 새 목소리 15개도 나왔어요.", d:"12/18", co:"gpt", name:"ChatGPT", src:"테크크런치", url:"https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/"},
      {t:"클로드 시트·화이트보드, 무료 요금제에서도", p:"표를 만들고 계산하는 '클로드 시트'와 함께 생각을 펼치는 '화이트보드'를 이제 무료 요금제에서도 쓸 수 있어요. 앤트로픽 요금 안내 페이지가 바뀐 것이 확인됐어요. 두 기능은 아직 시험판(베타)이에요.", d:"12/18", co:"claude", name:"클로드", src:"PricingSaaS", url:"https://pricingsaas.com/news/article/anthropic-opened-claude-sheets-and-whiteboards-to-free-plan-users"}
    ] },
  { id:"2026-12-18", label:"2026. 12. 18 (금)", short:"12/18 (금)",
    range:"어제(12/17)", days:["12/17"],
    s1:[
      {t:"프랑스 미스트랄, 값싼 공개 모델 「미스트랄 5」 2종 출시", p:"누구나 내려받아 고쳐 쓸 수 있는 공개(오픈 웨이트) 모델 '나노'와 '플래시'를 내놨어요. 성능은 중국 최고 모델보다 낮지만 돌리는 비용이 훨씬 싸대요. 오픈라우터 자료로는 공개 모델이 AI 사용의 78%를 차지해요(작년 말 31%).", d:"12/17", co:"etc", name:"미스트랄", src:"WIRED", url:"https://www.wired.com/story/mistral-nano-flash-5-ai-models-china/"},
      {t:"MIT 테크리뷰, 「차트 10개로 본 2026년 AI」", p:"중국 공개 모델이 미국 모델을 3~6개월 차이로 바짝 따라왔고, 세계 사람 모양 로봇(휴머노이드)의 약 80%를 중국이 만든대요. 2030년까지 데이터센터에 6.7조 달러가 더 들 수 있다는 전망도 실렸어요.", d:"12/17", co:"etc", name:"MIT 테크놀로지 리뷰", src:"MIT Technology Review", url:"https://www.technologyreview.com/2026/12/17/1153367/charts-ai-2026/"},
      {t:"AI 학습자료 회사 머코어 '보안 사고로 일부 작업 멈춤' 인정", p:"AI 회사들에 학습용 데이터를 만들어 주는 머코어가 해킹 사고 뒤 고객과 일부 작업을 잠시 멈췄다고 밝혔어요. 대표는 '24시간 안에 막았고 대부분 이번 주에 다시 시작한다'고 했어요. 앤트로픽·구글도 작업을 멈췄다고 보도됐어요.", d:"12/17", co:"etc", name:"머코어", src:"테크크런치", url:"https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/"}
    ],
    s2:[
      {t:"클로드 에이전트 7개에게 회사를 맡겨 봤더니", p:"미국 스타트업 연구진이 클로드 오퍼스 5.5로 만든 AI 에이전트 7개에게 12일 동안 실제 회사를 운영하게 했어요. 33,648달러(약 4,541만 원)를 쓰고 매출은 96달러뿐, 7곳 모두 손해였어요. 아직은 사람이 꼭 함께해야 한다는 교훈이에요.", d:"12/17", co:"claude", name:"클로드", src:"디지털투데이", url:"https://www.digitaltoday.co.kr/en/view/140517/ai-agents-fail-to-run-businesses-spend-45-million-won-and-make-only-96-dollars-in-revenue"},
      {t:"부부 상담사들, 클로드로 '부부 연습 과제' 만들어요", p:"미국의 한 상담사는 월 200달러짜리 클로드 요금제를 쓰며, 부부에게 줄 짧은 몸 이완 연습 과제를 클로드에게 받아 직접 다듬어 써요. 다만 '이혼 같은 큰 결정은 AI에게 맡기면 안 된다'고 선을 그어요.", d:"12/17", co:"claude", name:"클로드", src:"WIRED", url:"https://www.wired.com/story/these-couples-therapists-are-embracing-ai-to-help-resolve-relationship-conflicts/"},
      {t:"내 AI 비서가 보험회사 AI와 '보험 흥정'", p:"스페인에서 집주인이 개인 AI 비서에게 월세 보증보험을 찾아 달라고 하면, 보험사 아라그의 AI 에이전트와 서로 협상해 보장 기간(6·9·12·18개월)과 값을 맞춰 제안해 줘요. 가입은 보험사 웹사이트에서 직접 마무리해요(회사 발표).", d:"12/17", co:"etc", name:"인피니트워치·아라그", src:"PR Newswire(야후 파이낸스)", url:"https://finance.yahoo.com/technology/ai/articles/infinitewatch-launches-insurance-ai-agent-195800875.html"}
    ],
    s3:[
      {t:"클로드, 말로 일 시키고 이메일 답장 쓰기", p:"클로드에게 말로 '발표 자료 만들어 줘'처럼 일을 맡기고, 일하는 동안에도 계속 대화할 수 있어요(Pro 이상·Team). 컴퓨터 앱에서 받아쓰기(60개 언어)와 말로 메시지 초안을 쓰는 '퀵 라이트'도 나왔고, 휴대폰 실시간 통역은 시험판이에요.", d:"12/17", co:"claude", name:"클로드", src:"테크크런치", url:"https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/"},
      {t:"제미나이 라이브, 말하는 동안 일을 뒤에서 처리", p:"제미나이와 말로 대화하면서 여러 일을 한꺼번에 맡길 수 있고, 대화를 끝낸 뒤에도 일을 계속해요. 안드로이드·아이폰에 추가 요금 없이 퍼지는 중이고, 70개 넘는 언어를 지원해요.", d:"12/17", co:"gemini", name:"제미나이", src:"비즈니스 스탠다드", url:"https://www.business-standard.com/technology/tech-news/google-adds-agentic-capabilities-to-gemini-live-with-new-models-what-s-new-126121700363_1.html"},
      {t:"러버블, 말로 휴대폰 앱까지 만들어 앱스토어에", p:"코딩 없이 말로 앱을 만드는 러버블이 이제 아이폰·안드로이드 전용 앱(네이티브 앱)도 만들어 줘요. 시험해 보기와 앱스토어 제출 단계까지 한곳에서 도와주고, 모든 요금제에서 쓸 수 있어요.", d:"12/17", co:"etc", name:"러버블", src:"테크크런치", url:"https://techcrunch.com/2026/12/17/lovable-now-lets-you-vibe-code-native-ios-and-android-apps/"}
    ] },
  { id:"2026-12-17", label:"2026. 12. 17 (목)", short:"12/17 (목)",
    range:"어제와 오늘(12/16 ~ 12/17)", days:["12/16","12/17"],
    s1:[
      {t:"구글, 보안 전용 AI 「제미나이 티타늄」 공개", p:"해킹 약점을 찾고 고치는 데 특화된 모델이에요. 크롬에서 몰랐던 약점 140개를 찾았대요. 심사를 통과한 기관·기업만 쓸 수 있어요.", d:"12/17", co:"gemini", name:"제미나이", src:"구글 공식 블로그", url:"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"},
      {t:"구글, 어린이 개인정보 문제로 10억 달러 합의", p:"13세 미만에게 부모 동의 없이 제미나이를 쓰게 했다는 미국 공정거래위원회(FTC) 주장을 합의로 끝냈어요. 학교는 AI 기능 없는 검색을 고를 수 있게 된대요.", d:"12/17", co:"gemini", name:"구글", src:"테크크런치", url:"https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/"},
      {t:"리플릿, 코딩 에이전트 회사 클라인 인수", p:"코딩 도우미 클라인은 1,500만 번 넘게 내려받았고 매일 10만 명 넘게 써요. 기존 유료 이용권은 2027년 1월 15일까지만 쓸 수 있대요.", d:"12/17", co:"etc", name:"리플릿·클라인", src:"Unite.AI", url:"https://www.unite.ai/replit-acquires-cline-to-expand-enterprise-ai-deployment-options/"}
    ],
    s2:[
      {t:"회사 안 '입사·퇴사·노트북' 요청을 AI가 처리", p:"젠데스크가 직원 요청을 끝까지 처리하는 AI 에이전트를 내놨어요. 미리 써 본 300개 회사가 5주 동안 일을 600만 번 자동으로 돌려 약 50만 시간을 아꼈대요(회사 발표).", d:"12/16", co:"etc", name:"젠데스크", src:"techpartner.news", url:"https://www.techpartner.news/news/zendesk-launches-employee-service-ai-agents-to-automate-end-to-end-workplace-requests-631151"},
      {t:"공장 사고 보고서, 사진 한 장으로 채워요", p:"안전관리 회사 코리티의 AI 에이전트를 매일 쓰는 고객이 3개월 만에 3배 넘게 늘었대요. 한 자동차 회사는 미국 40곳 넘는 공장에서 쓰고, 말로 하는 사고 보고가 90초도 안 걸렸어요.", d:"12/16", co:"etc", name:"코리티", src:"GlobeNewswire", url:"https://www.financialcontent.com/article/gnwcq-2026-12-16-cority-reports-3x-jump-in-ai-agent-usage-since-august-as-industrial-firms-target-long-standing-operating-risks"},
      {t:"코인베이스도 'AI 에이전트가 직원보다 많아요'", p:"앤트로픽이 에이전트 수가 직원보다 훨씬 많다고 하자, 코인베이스 대표도 '우리도 그렇다'고 답했어요. 정확한 숫자는 밝히지 않았어요.", d:"12/17", co:"etc", name:"코인베이스", src:"Benzinga", url:"https://www.benzinga.com/crypto/cryptocurrency/26/12/64236517/brian-armstrong-says-ai-agents-substantially-outnumber-employees-at-coinbase-like-anthropic"}
    ],
    s3:[
      {t:"제미나이 맥 '컴퓨터 대신 조작', 한국 무료로", p:"맥 컴퓨터에서 제미나이가 앱을 대신 조작해 주는 기능을 무료 사용자(만 18세 이상 개인 계정)도 쓸 수 있게 됐어요. 미국·인도·일본·한국에서, 영어로 돼요.", d:"12/16", co:"gemini", name:"제미나이", src:"The Next Web", url:"https://thenextweb.com/news/google-gemini-mac-computer-use-free-four-countries"},
      {t:"파워포인트 안의 클로드, 슬라이드 여러 장을 한꺼번에", p:"클로드 포 파워포인트가 슬라이드를 한 장씩이 아니라 여러 장을 동시에 만들어 줘요. 정식 기능이에요.", d:"12/16", co:"claude", name:"클로드", src:"클로드 공식 변경 기록", url:"https://claude.com/changelog"},
      {t:"오픈AI 코덱스, 새 대화는 GPT-6.3 Astra로", p:"코딩 도우미 코덱스(Codex)의 새 대화가 GPT-6.3 Astra 모델로 시작돼요. 사용 한도의 70%·85%에 이르면 알려 주는 기능도 생겼어요.", d:"12/16", co:"gpt", name:"ChatGPT 코덱스", src:"Releasebot(오픈AI 업데이트 모음)", url:"https://releasebot.io/updates/openai"}
    ]
  },
  { id:"2026-12-16", label:"2026. 12. 16 (수)", short:"12/16 (수)",
    range:"최근 사흘(12/14 ~ 12/16)", days:["12/14","12/15","12/16"],
    s1:[
      {t:"오픈AI, 'AI가 혼자 다음 AI 만들기'는 안 한다", p:"사람 검토 없이 AI가 다음 AI를 만드는 방식(완전한 재귀적 자기개선)은 추진하지 않겠다고 밝혔고, 연구팀 이름도 '리서치 인텔리전스'로 바꿨대요.", d:"12/14", co:"gpt", name:"ChatGPT", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218495"},
      {t:"AI 코딩 도우미 노린 악성코드, 깃허브 400여 곳에", p:"클로드 코드·제미나이 CLI 같은 도구가 저장소의 설정 파일을 읽을 때 작동하게 숨겼대요. 7일 44분 만에 39개 계정 저장소 345곳, 10일 기준 약 50개 계정 400개 이상으로 늘었어요.", d:"12/15", co:"etc", name:"보안업체 AIR", src:"AI타임스", url:"https://www.aitimes.com/news/articleView.html?idxno=218480"},
      {t:"트럼프 대통령, 시진핑 주석과 AI 안전 논의하겠다", p:"G20 회의에서 AI 규제는 필요하지만 지나친 규제는 반대한다며, 중국과 AI 안전장치를 논의하겠다고 밝혔대요.", d:"12/16", co:"etc", name:"미국 정부", src:"SBS 아침 뉴스", url:"https://news.sbs.co.kr/english/article.do?news_id=N1008894826"}
    ],
    s2:[
      {t:"앤트로픽 직원 5,300명 곁에 클로드 에이전트 약 43,000개", p:"10월 기준 회사 안에서 에이전트 약 43,000개가 동시에 일했대요(8월엔 약 30,000개). 약 4분의 3은 10개 넘는 에이전트가 한 팀으로 일해요.", d:"12/15", co:"claude", name:"클로드", src:"앤트로픽 공식 보고서", url:"https://www.anthropic.com/institute/scaling-agents"},
      {t:"영업 담당자가 클로드로 세일즈포스 일 처리", p:"고객 회사 조사, 통화 준비, 영업 현황 점검, 고객관리(CRM) 기록 초안까지 클로드 안에서 해요. 팀·기업 요금제에서 정식으로 쓸 수 있어요.", d:"12/15", co:"claude", name:"클로드", src:"클로드 공식 변경 기록", url:"https://claude.com/changelog"},
      {t:"말로 부리는 집안 비서 제미나이 포 홈, 한국 미리 써보기", p:"구글 홈·네스트 스피커의 음성 비서를 한국에서도 미리 써 볼 수 있게 됐고, 한국어도 지원해요. 몇 주에 걸쳐 차례로 열린대요.", d:"12/15", co:"gemini", name:"제미나이", src:"Droid Life", url:"https://www.droid-life.com/2026/12/09/gemini-and-google-home-pick-up-big-december-update/"}
    ],
    s3:[
      {t:"ChatGPT 스카이다이브, 말하면 맥을 대신 조작", p:"화면을 실시간으로 보면서 클릭·입력을 대신 해 줘요. 기존 컴퓨터 조작 기능보다 10배 넘게 빠르대요. 지금은 맥 앱의 Pro 요금제 등에서만 되고 Plus는 안 돼요.", d:"12/14", co:"gpt", name:"ChatGPT", src:"오픈AI 공식 발표", url:"https://openai.com/index/meet-skydive/"},
      {t:"클로드에게 말하면 휴대폰 위젯을 만들어 줘요", p:"원하는 내용을 설명하면 홈 화면 위젯(작은 정보 창)을 만들어 줘요. 프로·맥스·울트라 요금제 시험판이고 안드로이드도 돼요. 보통 15~60분마다 새로 고쳐진대요.", d:"12/14", co:"claude", name:"클로드", src:"디지털포커스", url:"https://www.digitalfocus.news/news/articleView.html?idxno=26360"},
      {t:"클로드 사이언스, 더 쓰기 쉽게", p:"연구자들이 클로드 안에서 다른 프로젝트·도구와 함께 클로드 사이언스(연구용 기능)를 쓸 수 있게 됐어요.", d:"12/15", co:"claude", name:"클로드", src:"클로드 제품 소식", url:"https://claude.com/resources/product-updates"}
    ]
  },
  { id:"2026-12-15", label:"2026. 12. 15 (화)", short:"12/15 (화)",
    range:"어제와 오늘(12/14 ~ 12/15)", days:["12/14","12/15"],
    s1:[
      {t:"딥시크, 새 공개 모델 V4.1-Flash 출시", p:"누구나 내려받아 쓸 수 있게(MIT 라이선스) 공개했고, 도구 여러 개를 한꺼번에 부를 수 있대요.", d:"12/14", co:"etc", name:"딥시크", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"},
      {t:"클라우드플레어, AI 회사와 7년 계약", p:"이름을 밝히지 않은 미국 AI 회사와 86억 달러가 넘는 CPU(컴퓨터 두뇌) 계약을 맺었어요.", d:"12/14", co:"etc", name:"클라우드플레어", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"},
      {t:"오라클, 클라우드 매출 80% 늘어", p:"2분기 매출이 38% 늘어 221억 달러였고, 구글·메타 등과 420억 달러어치 새 클라우드 계약을 맺었대요.", d:"12/14", co:"etc", name:"오라클", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"}
    ],
    s2:[
      {t:"사람 대신 AI 에이전트가 보는 질문 사이트", p:"개발자 질문 사이트 스택오버플로가 AI 코딩 에이전트용 사이트를 소개했어요. 엔지니어 두 명이 만들었대요.", d:"12/14", co:"etc", name:"스택오버플로", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"},
      {t:"앤트로픽, 사용자 49만 명에게 물어보니", p:"490,074명 설문에서 묻지 않았는데도 'AI에 너무 기대게 된다'는 걱정이 먼저 나왔대요.", d:"12/14", co:"claude", name:"클로드", src:"AI Tools Recap", url:"https://www.aitoolsrecap.com/Month/December"},
      {t:"엔비디아, 에이전트로 어려운 계산 문제 해결", p:"코딩 에이전트에게 맡겨 최적화 오차를 91%에서 0.67%로 줄였고, 비용은 약 32달러였대요.", d:"12/14", co:"etc", name:"엔비디아", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"}
    ],
    s3:[
      {t:"ChatGPT, 대화·작업 탭을 하나로", p:"Chat과 Work 탭이 합쳐졌고, ChatGPT와 Codex(코딩 도구)가 사용량을 함께 나눠 써요.", d:"12/14", co:"gpt", name:"ChatGPT", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"},
      {t:"일레븐랩스, 노래까지 하는 더빙 모델", p:"Eleven Dubbing v2.5는 90개가 넘는 언어로 노래까지 더빙할 수 있대요.", d:"12/15", co:"etc", name:"일레븐랩스", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"},
      {t:"메타, 코드가 안전한지 검사하는 도구 3종", p:"수학 증명 검사기(Lean)로 코드가 안전한지 확인하는 공개 도구를 내놨어요.", d:"12/14", co:"etc", name:"메타", src:"AI Weekly", url:"https://aiweekly.co/es/alerts"}
    ]
  },
  { id:"2026-12-14", label:"2026. 12. 14 (월)", short:"12/14 (월)",
    range:"최근 일주일(12/8 ~ 12/13)", days:["12/8","12/9","12/10","12/11","12/12","12/13"],
    s1:[
      {t:"ChatGPT에 새 모델 GPT-6.3 Astra", p:"코딩, 시각 디자인, 분석 실력이 좋아졌다고 오픈AI가 밝혔어요.", d:"12/11", co:"gpt", name:"ChatGPT", src:"공식 업데이트 노트", url:"https://help.openai.com/en/articles/6825453-chatgpt-release-notes"},
      {t:"구글, 이미지 모델 Nano Banana 3 공개", p:"그림 속 물건을 하나씩 따로 고치고, 이미지를 층(레이어)으로 나눠 준대요.", d:"12/9", co:"gemini", name:"제미나이", src:"AI Tools Recap", url:"https://www.aitoolsrecap.com/Month/December"},
      {t:"앤트로픽, 나스닥100 편입 소식", p:"미국 기술주 대표 지수에 들어간다는 보도예요. 공식 발표로 한 번 더 확인해요.", d:"12/13", co:"claude", name:"클로드", tags:["warn"], src:"AI Tools Recap", url:"https://www.aitoolsrecap.com/Month/December"}
    ],
    s2:[
      {t:"클로드가 회계 장부를 읽고 고쳐요", p:"퀵북스(QuickBooks)를 연결해 장부를 보고 기록까지 맡길 수 있게 됐어요.", d:"12/8", co:"claude", name:"클로드", tags:["us"], src:"OpenTools", url:"https://opentools.ai/news/claude-cryptanalysis-ban-usage-policy-what-is-blocked"},
      {t:"회사 메신저 슬랙 안의 클로드 태그", p:"팀 대화방에서 클로드를 불러 일을 시키는 기능이 정식으로 나왔어요. (팀·기업 요금제)", d:"12/8", co:"claude", name:"클로드", src:"OpenTools", url:"https://opentools.ai/news/claude-cryptanalysis-ban-usage-policy-what-is-blocked"},
      {t:"제미나이 업무 에이전트, 모든 규모 회사로", p:"작은 회사도 웹과 휴대폰에서 쓸 수 있게 됐고, PC 앱은 나중에 나온대요.", d:"12/9", co:"gemini", name:"제미나이", src:"RTTNews", url:"https://www.rttnews.com/3721929/google-launches-gemini-agent-with-expanded-ai.aspx"}
    ],
    s3:[
      {t:"클로드 듀엣, 시험판 졸업", p:"연구용 미리보기(시험판) 딱지를 떼고 정식 기능이 됐대요.", d:"12/11", co:"claude", name:"클로드", src:"AI Tools Recap", url:"https://www.aitoolsrecap.com/Month/December"},
      {t:"내가 만든 그림으로 선물 주문", p:"ChatGPT로 만든 디자인을 컵·옷 같은 기념품으로 바로 주문할 수 있어요.", d:"12/10", co:"gpt", name:"ChatGPT", tags:["us"], src:"공식 업데이트 노트", url:"https://help.openai.com/en/articles/6825453-chatgpt-release-notes"},
      {t:"받아쓰기 전용 모델 출시", p:"말을 글자로 옮기는 일만 하는 새 제미나이 모델이 나왔어요.", d:"12/11", co:"gemini", name:"제미나이", src:"AI Tools Recap", url:"https://www.aitoolsrecap.com/Month/December"}
    ]
  }
];
