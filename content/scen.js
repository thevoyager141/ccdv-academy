/* 연습용 상황: 문항의 sc 값이 가리키는 상황. 모의고사 화면 왼쪽에 brief가 나옴.
   공식 가이드에는 상황 목록이 없어서 이 사이트가 만든 연습용 상황임.
   en·brief는 시험 화면용 영어, ko·briefKo는 시험 구조 분석과 결과 화면용 번역, asks는 시험 구조 분석에 나오는 '묻는 내용'.
   연습 문제 풀의 모든 문항에 sc 값이 있어야 모의고사가 좌우 화면으로 나옴 */
window.CCAO_SCEN = {
 "dvs1": {
  "en": "Customer-facing assistants and support agents",
  "ko": "고객 응대 어시스턴트와 지원 에이전트",
  "brief": "<p>You are a developer on a solutions team that helps other teams build with Claude. In this scenario, the teams you work with are building customer-facing assistants: support bots, chat features, ticket routing and triage, and agents that look up accounts, orders, and refunds. Their systems call the Claude API with tools and streaming, and most of them handle customer data.</p><p>Each question in this scenario describes one team's system. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>다른 팀이 Claude로 기능을 만들도록 돕는 솔루션 팀의 개발자임. 이 상황에서 함께 일하는 팀들은 고객을 직접 상대하는 어시스턴트를 만듦. 지원 봇, 채팅 기능, 문의 분류와 배정, 계정·주문·환불을 조회하는 에이전트가 여기에 들어감. 이 시스템들은 도구와 스트리밍을 써서 Claude API를 호출하고, 대부분 고객 데이터를 다룸.</p><p>이 상황의 문항은 저마다 팀 한 곳의 시스템을 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["대화 기록, 스트리밍, 재시도처럼 채팅 기능의 요청과 응답 처리", "고객 계정과 환불을 다루는 도구의 설계와 승인 절차", "지원 답변과 분류 프롬프트의 평가와 회귀 점검", "API 키, 고객 데이터, 프롬프트 인젝션에 대한 방어"]
 },
 "dvs2": {
  "en": "Document and data processing pipelines",
  "ko": "문서·데이터 처리 파이프라인",
  "brief": "<p>You are a developer on a solutions team that helps other teams build with Claude. In this scenario, the teams you work with run pipelines that classify, extract, summarize, and answer questions over documents such as contracts, invoices, claims, and product listings. Many of these jobs run at high volume or overnight, so the teams care about cost, consistent output, error handling, and answers that can be traced back to the source.</p><p>Each question in this scenario describes one team's system. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>다른 팀이 Claude로 기능을 만들도록 돕는 솔루션 팀의 개발자임. 이 상황에서 함께 일하는 팀들은 계약서, 송장, 보험 청구, 상품 목록 같은 문서를 분류, 추출, 요약하고 문서에 관한 질문에 답하는 파이프라인을 운영함. 이 작업의 상당수는 대량으로 돌거나 밤사이에 돌기 때문에 팀들은 비용, 일관된 출력, 오류 처리, 원문까지 추적할 수 있는 답을 중요하게 봄.</p><p>이 상황의 문항은 저마다 팀 한 곳의 시스템을 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["구조화 출력과 스키마, 잘린 JSON과 거절 응답의 처리", "Files API, 배치 처리, 프롬프트 캐싱으로 비용과 시간 줄이기", "모델 교체와 지원 종료에 대비한 회귀 평가", "문서에 근거한 답변과 인용, 문서 속 지시문의 분리"]
 },
 "dvs3": {
  "en": "Claude Code and coding agents in engineering teams",
  "ko": "개발팀의 Claude Code와 코딩 에이전트",
  "brief": "<p>You are a developer on a solutions team that helps other teams build with Claude. In this scenario, the teams you work with are engineering teams that use Claude Code and coding agents in their repositories and in CI. They are setting up shared instructions, permissions, skills, subagents, hooks, plugins, and MCP servers, and they want the same rules to hold on every developer's machine and in automated runs.</p><p>Each question in this scenario describes one team's setup. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>다른 팀이 Claude로 기능을 만들도록 돕는 솔루션 팀의 개발자임. 이 상황에서 함께 일하는 팀들은 저장소와 CI에서 Claude Code와 코딩 에이전트를 쓰는 개발팀임. 이 팀들은 공유 지침, 권한, 스킬, 서브에이전트, 훅, 플러그인, MCP 서버를 구성하고 있고, 모든 개발자의 컴퓨터와 자동 실행에서 같은 규칙이 지켜지기를 원함.</p><p>이 상황의 문항은 저마다 팀 한 곳의 구성을 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["CLAUDE.md, 설정 파일, 권한 규칙이 적용되는 범위와 우선순위", "스킬, 서브에이전트, 훅, 플러그인 중 요구에 맞는 확장 방식", "CI와 헤드리스 실행, MCP 서버 구성과 공유", "코딩 에이전트의 세션과 메모리 관리, 평가 방법"]
 },
 "dvs4": {
  "en": "Autonomous and long-running agents",
  "ko": "자율 에이전트와 장시간 실행 에이전트",
  "brief": "<p>You are a developer on a solutions team that helps other teams build with Claude. In this scenario, the teams you work with are building agents that work through many tool calls with little supervision: research agents, data and operations agents, and agents that read content from outside the company. They need to control what an agent may do, how much it spends, what stays in its context, and which credentials it can reach.</p><p>Each question in this scenario describes one team's agent. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>다른 팀이 Claude로 기능을 만들도록 돕는 솔루션 팀의 개발자임. 이 상황에서 함께 일하는 팀들은 사람의 감독이 거의 없이 도구를 여러 번 호출하며 일하는 에이전트를 만듦. 리서치 에이전트, 데이터·운영 에이전트, 회사 밖의 콘텐츠를 읽는 에이전트가 여기에 들어감. 이 팀들은 에이전트가 할 수 있는 일, 쓰는 비용, 컨텍스트에 남는 내용, 접근할 수 있는 자격 증명을 통제해야 함.</p><p>이 상황의 문항은 저마다 팀 한 곳의 에이전트를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["에이전트 루프의 종료 조건과 도구 결과 전달", "권한 모드, 훅, 거부 규칙으로 금지 동작을 강제하는 방법", "긴 실행에서 컨텍스트를 관리하고 비용 한도를 두는 방법", "신뢰할 수 없는 입력과 자격 증명의 분리"]
 }
};
