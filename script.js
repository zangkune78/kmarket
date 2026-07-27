/**
 * 나라장터 종합쇼핑몰 이용안내 포털 - 메인 자바스크립트 (Vanilla ES6+)
 * 외부 API 통신 및 HTTP 요청 없이 100% 클라이언트(file://) 환경에서 완벽 작동
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. 포털 내부 데이터베이스 (PORTAL_DATA) - Mock Data
  // ==========================================================================
  const PORTAL_DATA = {
    // 주요 서비스 카테고리
    services: [
      {
        id: 'srv-1',
        title: '다수공급자계약 (MAS)',
        badge: '인기제도',
        badgeType: 'hot',
        desc: '조달청이 품질·성능이 유사한 물품을 2인 이상의 다수 공급자와 계약하여 쇼핑몰에 등록하고 수요기관이 선택하는 공공조달 표준 계약 제도입니다.',
        tags: ['#다수공급자', '#2단계경쟁', '#선택구매'],
        details: `
          <h4>다수공급자계약(MAS) 핵심 포인트</h4>
          <ul>
            <li><strong>개념:</strong> 규격화된 물품 중 다양한 품목과 가격대를 쇼핑몰에 등록하여 선택의 폭 확대</li>
            <li><strong>주요 특징:</strong> 별도 단독입찰 절차 없이 상시 등록 및 구매 가능</li>
            <li><strong>2단계경쟁 의무:</strong> 일정 금액 이상 구매 시 5개 이상 계약상대자 대상 가격/성능 제안요청 필수</li>
          </ul>
        `
      },
      {
        id: 'srv-2',
        title: '제3자 단가계약',
        badge: '핵심제도',
        badgeType: 'recommend',
        desc: '조달청장이 수요기관을 대행하여 미리 단가계약을 체결해 두고, 각 수요기관이 필요한 시점에 쇼핑몰에서 직접 납품요구하여 납품받는 시스템입니다.',
        tags: ['#단가계약', '#납품요구', '#신속구매'],
        details: `
          <h4>제3자 단가계약 주요 특징</h4>
          <ul>
            <li><strong>편의성:</strong> 계약절차를 조달청이 전담하므로 수요기관의 계약 행정 부담 대폭 감소</li>
            <li><strong>적용 품목:</strong> 통상적으로 보수, 사무용품, 시설재 등 반복 구매 물자</li>
            <li><strong>납품 기한:</strong> 계약서에 명시된 납품 기한(보통 14일~30일) 준수</li>
          </ul>
        `
      },
      {
        id: 'srv-3',
        title: '우수조달물품 지정제도',
        badge: '기술우수',
        badgeType: 'recommend',
        desc: '중소·벤처기업이 개발한 기술개발제품의 기술성 및 품질을 엄격히 평가하여 지정된 우수제품에 대해 수의계약을 지원하는 우대 제도입니다.',
        tags: ['#우수제품', '#수의계약', '#기술인증'],
        details: `
          <h4>우수조달물품 지정 혜택</h4>
          <ul>
            <li><strong>수의계약 허용:</strong> 국가계약법령에 따라 지정 기간 동안 수의계약 가능</li>
            <li><strong>우선구매 권고:</strong> 공공기관 의무 구매 대상 지원 지정</li>
            <li><strong>쇼핑몰 별도 카테고리:</strong> 우수제품 전용 로고 및 상단 노출 지원</li>
          </ul>
        `
      },
      {
        id: 'srv-4',
        title: '카탈로그 계약',
        badge: '신규제도',
        badgeType: 'new',
        desc: '정형화된 규격 설정이 어려운 서비스 및 복합 물품에 대해 카탈로그를 활용하여 계약을 체결하고 제안서 평가로 최종 납품업체를 선정합니다.',
        tags: ['#서비스용역', '#카탈로그', '#맞춤형'],
        details: `
          <h4>카탈로그 계약 도입 효과</h4>
          <ul>
            <li><strong>용역·IT 포함:</strong> 기존 물품 위주 쇼핑몰을 서비스 분야까지 확장</li>
            <li><strong>맞춤 상품:</strong> 수요기관의 특수 요구사항에 적응할 수 있는 유연한 계약 structure</li>
          </ul>
        `
      },
      {
        id: 'srv-5',
        title: '창업·벤처기업 희망드림몰',
        badge: '기업지원',
        badgeType: 'recommend',
        desc: '초기 창업기업 및 벤처기업의 공공조달시장 진입을 돕기 위해 실적 기준을 완화하고 소액 전용 단가계약 등록을 지원합니다.',
        tags: ['#창업기업', '#진입장벽완화', '#소액구매'],
        details: `
          <h4>창업기업 공공판로 지원책</h4>
          <ul>
            <li><strong>납품실적 요건 면제/완화:</strong> 납품 실적이 부족한 초기 기업도 등록 가능</li>
            <li><strong>창업기업 전용 몰:</strong> 수요기관이 손쉽게 창업기업 제품을 검색·발주</li>
          </ul>
        `
      },
      {
        id: 'srv-6',
        title: '2단계경쟁 제안요청 시스템',
        badge: '공정조달',
        badgeType: 'hot',
        desc: 'MAS 등록물품 구매 시 일정 금액 초과 구매 건에 대해 다수 업체에 가격 할인 및 성능 제안을 요청하여 최적의 업체를 자동으로 비교·선정합니다.',
        tags: ['#제안요청', '#자동평가', '#예산절감'],
        details: `
          <h4>MAS 2단계경쟁 세부 운영 방식</h4>
          <ul>
            <li><strong>대상 금액:</strong> 일반물품 1억원 이상 / 중소기업자간 경쟁제품 5천만원 이상</li>
            <li><strong>제안기간:</strong> 최소 5일(영업일 기준) 이상의 제안 기간 부여</li>
            <li><strong>평가 방식:</strong> 종합쇼핑몰 내 자동 종합평가 시스템으로 공정성 확보</li>
          </ul>
        `
      }
    ],

    // 이용 절차 가이드 (수요기관 vs 공급업체)
    workflows: {
      demand: [
        {
          step: 1,
          title: '회원가입 및 인증서 등록',
          shortDesc: '수요기관 등록 및 GPKI/정부공인인증서 등록',
          detailTitle: 'Step 1. 수요기관 사용자 등록 및 권한 설정',
          desc: '나라장터에 수요기관으로 등록되어 있어야 나라장터 종합쇼핑몰 이용이 가능합니다. 기관 인증서(GPKI/EPKI 또는 사업자 인증서)를 등록하고 발주/결재 권한을 부여받으세요.',
          checklist: [
            '소속 기관의 기관코드 및 사업자등록번호 확인',
            '행정전자서명(GPKI) 또는 교육기관 전자서명(EPKI) 준비',
            '나라장터 종합쇼핑몰 전용 사용자 아이디 생성 및 승인'
          ],
          tips: '💡 팁: 기관 내 구매 담당자와 결재권자의 권한이 구분되어 있는지 시스템 마이페이지에서 미리 점검하세요.'
        },
        {
          step: 2,
          title: '물품 검색 및 비교 장바구니',
          shortDesc: '필요 물품 검색, 규격 비교 및 담기',
          detailTitle: 'Step 2. 쇼핑몰 물품 탐색 및 단가/규격 비교',
          desc: '종합쇼핑몰 검색창에서 품명, 식별번호, 제조사 등을 검색합니다. 규격비교 기능을 활용하여 2개 이상 업체의 품질, 가격, A/S 조건을 한눈에 비교할 수 있습니다.',
          checklist: [
            '납품장소 및 납품기한 수용 가능 여부 확인',
            '동일 품목군의 옵션 및 부속품 추가 여부 검토',
            'MAS 2단계경쟁 대상 금액 여부 미리 체크'
          ],
          tips: '💡 팁: 관심 상품은 [장바구니] 또는 [관심물품]으로 지정해 두면 추후 결재 요청 시 유용합니다.'
        },
        {
          step: 3,
          title: '납품요구서 작성 및 결재',
          shortDesc: '구매 확정 및 내부 결재 후 조달청 전송',
          detailTitle: 'Step 3. 납품요구서 결재 및 발주 전송',
          desc: '선택한 물품에 대해 납품수량, 납품장소, 인도조건을 지정하여 납품요구서를 작성합니다. 수요기관 내부 전자결재를 완료하면 조달청을 통해 계약상대자(공급업체)에게 즉시 통보됩니다.',
          checklist: [
            '예산과목 및 지출원인행위 예산 잔액 확인',
            '분할 납품이 필요한 경우 분할납품조건 명시',
            '조달수수료 자동 계산 금액 확인'
          ],
          tips: '💡 팁: MAS 2단계경쟁 대상인 경우, 제안요청서를 작성하여 5개 이상 업체에 제안요청을 진행해야 합니다.'
        },
        {
          step: 4,
          title: '납품이행 및 검사/검수',
          shortDesc: '물품 수령 및 규격 검수증 발급',
          detailTitle: 'Step 4. 현장 물품 인수 및 검사·검수',
          desc: '공급업체가 물품을 납품하면 현장에서 규격, 수량, 파손 여부를 확인합니다. 검사 승인 후 나라장터 시스템에서 [물품인수 및 검사·검수증]을 전자 발급합니다.',
          checklist: [
            '납품기한 내 납품 여부 (지체상금 발생 여부 확인)',
            '계약 규격서와 실제 납품된 물품 모델명 일치 여부',
            '나라장터 웹상에서 검사검수완료 승인 버튼 클릭'
          ],
          tips: '💡 팁: 검수증 발급이 완료되어야 공급업체가 대금을 청구할 수 있습니다.'
        },
        {
          step: 5,
          title: '대금 청구 수신 및 지급',
          shortDesc: '전자세금계산서 확인 및 지출 처리',
          detailTitle: 'Step 5. 대금 지출 결재 및 계좌 이체 완료',
          desc: '공급업체가 제출한 전자세금계산서 및 대금청구서를 확인하고, 수요기관 대금직접지급 시스템 또는 조달청 대불 시스템을 통해 약정 계좌로 대금을 지급합니다.',
          checklist: [
            '국세/지방세 완납증명서 이상 유무 확인',
            '전자세금계산서 승인번호 및 거래처 계좌 일치 확인',
            '대금 지급 처리 후 나라장터 결제완료 상태 변경'
          ],
          tips: '💡 팁: 검수 완료일로부터 5일 이내(법정 지급기한)에 대금 지급을 완료해야 합니다.'
        }
      ],

      supplier: [
        {
          step: 1,
          title: '입찰참가자격 등록 및 인증',
          shortDesc: '조달청 입찰참가자격 등록 및 범용인증서 발급',
          detailTitle: 'Step 1. 조달업체 등록 및 경쟁입찰참가자격 획득',
          desc: '나라장터에 조달업체로 등록하고 판매하고자 하는 물품의 세부품명번호를 입찰참가자격에 추가합니다. 지문보안토크 또는 사업자 범용인증서를 등록하세요.',
          checklist: [
            '사업자등록증, 공장등록증 또는 제조/유통 관련 인허가 서류 준비',
            '조달청 세부품명번호(10자리) 신청 및 승인',
            '범용 사업자 공인인증서 등록'
          ],
          tips: '💡 팁: 직접생산확인증명서가 필요한 품목인지 사전 확인이 필수입니다.'
        },
        {
          step: 2,
          title: '쇼핑몰 계약 신청 (MAS 등)',
          shortDesc: '적격성 평가 서류 제출 및 단가계약 체결',
          detailTitle: 'Step 2. 적격성 평가 및 계약 체결',
          desc: '다수공급자계약(MAS) 구매공고를 확인하고, 적격심사 신청서, 경영상태 평가서, 규격서, 가격자료를 제출하여 조달청과 단가계약을 체결합니다.',
          checklist: [
            '물품 다수공급자계약 구매공고 확인 (나라장터 공고란)',
            '적격성 평가 서류 및 품질검사 성적서 제출',
            '가격조서 제출 및 조달청과 단가협상 진행'
          ],
          tips: '💡 팁: 시험성적서 유효기간(보통 1년)을 숙지하여 기한 내 제출하세요.'
        },
        {
          step: 3,
          title: '상품 등록 및 쇼핑몰 게시',
          shortDesc: '물품 식별번호 부여 및 카탈로그 이미지 등록',
          detailTitle: 'Step 3. 종합쇼핑몰 물품 승인 및 상품 페이지 작성',
          desc: '계약이 체결되면 상품별 이미지, 세부 스펙, A/S 안내, 옵션 가격을 입력하여 나라장터 종합쇼핑몰에 최종 상품으로 등록·게시합니다.',
          checklist: [
            '고화질 대표 상품 이미지(대표 cut 및 세부 cut) 업로드',
            '정확한 인증 마크(KC인증, 록색인증, 우수제품 등) 매칭',
            '납품 가능 지역 및 기본 납품소요일수 입력'
          ],
          tips: '💡 팁: 매력적인 이미지와 명확한 상세 설명은 수요기관의 선택 확률을 대폭 높여줍니다.'
        },
        {
          step: 4,
          title: '납품요구 수신 및 물품 납품',
          shortDesc: '납품요구서 확인, 제조·배송 및 현장 설치',
          detailTitle: 'Step 4. 납품통보 확인 및 납품 이행',
          desc: '수요기관에서 보낸 납품요구서 접수를 확인하고, 계약 규격에 맞춰 물품을 제조/배송한 뒤 지정된 납품장소에 설치 및 인수를 완료합니다.',
          checklist: [
            '납품요구서의 납품기한 및 인도조건 재확인',
            '분할납품요청 시 지정 일정에 따른 수량 배송',
            '현장 담당자에게 물품 인도 후 검사/검수 요청'
          ],
          tips: '💡 팁: 납품 지연 우려 시 즉시 수요기관에 서면으로 납품기한 연장 신청을 문의해야 지체상금을 방지할 수 있습니다.'
        },
        {
          step: 5,
          title: '검수 확인 및 전자 대금 청구',
          shortDesc: '검수증 발급 확인, 세금계산서 청구 및 수금',
          detailTitle: 'Step 5. 전자세금계산서 발급 및 대금 수금',
          desc: '수요기관의 검사·검수완료 확인을 시스템에서 확인한 후, 나라장터 대금청구 메뉴에서 전자세금계산서를 발행하여 대금을 청구하고 수금합니다.',
          checklist: [
            '나라장터 [물품인수증/검수증] 승인 여부 조회',
            '국세청 홈택스 또는 나라장터 연계 전자세금계산서 작성',
            '지방세/국세 납세증명서 첨부 후 대금청구서 전송'
          ],
          tips: '💡 팁: 조달청 대불 시스템 이용 시 수요기관 지급 전이라도 4시간 이내 신속 수금(대불) 신청이 가능합니다.'
        }
      ]
    },

    // FAQ 데이터 (카테고리별)
    faqs: [
      {
        id: 'faq-1',
        category: 'contract',
        question: '다수공급자계약(MAS) 2단계경쟁은 언제 반드시 거쳐야 하나요?',
        answer: '수요기관이 MAS 등록물품을 구매할 때, 1회 납품요구 금액이 **일반 물품은 1억원 이상**, **중소기업자간 경쟁제품은 5천만원 이상**인 경우 반드시 5개 이상 계약상대자에게 제안요청을 실시하여 2단계경쟁을 거쳐야 합니다.'
      },
      {
        id: 'faq-2',
        category: 'demand',
        question: '수요기관에서 납품요구 후 변경 또는 취소가 가능한가요?',
        answer: '공급업체가 납품요구를 승인하고 제작/배송을 시작하기 전이라면 공급업체와의 동의를 거쳐 나라장터 시스템 내에서 **[납품요구 변경/취소 신청서]**를 작성하여 변경 처리할 수 있습니다. 단, 제작이 완료되었거나 출고된 경우에는 지체상금이나 위약금이 발생할 수 있습니다.'
      },
      {
        id: 'faq-3',
        category: 'supplier',
        question: 'MAS 계약 기간 중 상품 가격을 인하할 수 있나요?',
        answer: '네, 가능합니다. 계약상대자는 계약 기간 중 언제든지 나라장터 쇼핑몰 계약변경 시스템을 통해 **[자발적 가격인하]**를 신청할 수 있습니다. 인하된 가격은 조달청 승인 후 즉시 쇼핑몰 가격에 반영됩니다.'
      },
      {
        id: 'faq-4',
        category: 'payment',
        question: '검수완료 후 대금 청구 시 준비해야 하는 첨부 서류는 무엇인가요?',
        answer: '기본적으로 **전자세금계산서**, **통장사본**, **국세 납세증명서**, **지방세 납세증명서**, **4대보험 완납증명서**가 필요합니다. 대금 청구 메뉴에서 전자적으로 국세청/지방세 시스템과 자동 연동되므로 온라인 첨부가 편리합니다.'
      },
      {
        id: 'faq-5',
        category: 'system',
        question: 'file:// 로컬 파일 환경에서 인증서 로그인이나 조회 에러가 발생하는 이유는 무엇인가요?',
        answer: '본 안내 포탈은 사용자의 이해를 돕기 위한 **순수 안내용 포탈**입니다. 실제 국가계약 전자서명 로그인 및 실시간 입찰조회는 조달청 공식 보안 정책상 `https://shopping.g2b.go.kr` 서버 접속 환경에서만 보안 모듈(GPKI/NPKI)이 작동합니다.'
      },
      {
        id: 'faq-6',
        category: 'contract',
        question: '제3자 단가계약과 일반 총액입찰 계약의 차이점은 무엇인가요?',
        answer: '총액입찰은 특정 1회성 사업에 대해 사업 전체 금액으로 입찰을 진행하여 1개 낙찰자와 계약하는 방식이며, 제3자 단가계약은 조달청이 품목별 단가를 미리 정해두고 수요기관이 필요한 만큼 수시로 분할 구매하는 방식입니다.'
      },
      {
        id: 'faq-7',
        category: 'demand',
        question: '수요기관 조달수수료율은 어떻게 계산되나요?',
        answer: '조달수수료는 구매금액 및 품목(일반물품, MAS, 3자단가 등)에 따라 다르게 적용됩니다. 통상 구매금액의 0.2%~0.5% 수준이며, 납품요구서 작성 시 시스템에서 자동 계산되어 표시됩니다.'
      },
      {
        id: 'faq-8',
        category: 'supplier',
        question: 'MAS 2단계경쟁 제안서 제출 기한을 놓치면 어떻게 되나요?',
        answer: '제안요청서에 명시된 마감 시각(보통 5일 이상 부여)이 지나면 제출이 불가능합니다. 제출 미완료 시 해당 2단계경쟁 평가 대상에서 자동으로 제외되므로 마감 1~2시간 전 미리 전송을 추천합니다.'
      }
    ],

    // 서식 및 가이드 다운로드 데이터
    resources: [
      {
        id: 'res-1',
        title: '다수공급자계약(MAS) 규격물품 제출서 서식',
        ext: 'hwp',
        size: '45 KB',
        desc: 'MAS 단가계약 신청 시 제출하는 대표 규격서 및 품목별 사양서 표준 양식입니다.',
        content: `===========================================================
[서식 1호] 다수공급자계약(MAS) 규격물품 제출서
===========================================================
1. 신청업체명: (주)대한조달산업
2. 사업자등록번호: 123-45-67890
3. 대표자: 홍길동
4. 품명 및 세부품명번호: 사무용의자 (4411150101)

[물품 세부 규격 사양]
 - 모델명: K-CHAIR-2026
 - 크기(WxDxH): 650 x 600 x 1150 mm
 - 재질: 친환경 메쉬, 알루미늄 다이캐스팅
 - 보증기간: 무상 A/S 3년

위와 같이 나라장터 종합쇼핑몰 MAS 계약 물품 규격을 제출합니다.
2026년 07월 27일
신청인: (주)대한조달산업 (인)`
      },
      {
        id: 'res-2',
        title: '수요기관 납품요구 변경/취소 신청서 양식',
        ext: 'docx',
        size: '38 KB',
        desc: '납품요구 승인 완료 건에 대해 수량, 납품일자, 설치장소 등을 변경할 때 사용하는 공식 신청서입니다.',
        content: `===========================================================
[서식 2호] 수요기관 납품요구 변경/취소 신청서
===========================================================
- 납품요구번호: 20260727001-00
- 수요기관명: ○○특별시 교육청
- 계약상대자: (주)한국IT솔루션

[변경 사유 및 내용]
 1. 기존 납품기한: 2026년 08월 15일
 2. 변경 납품기한: 2026년 08월 30일 (15일 연장)
 3. 변경 사유: 기관 리모델링 공사 지연에 따른 설치 현장 진입 불가

상기와 같이 공급업체 합의 하에 납품요구 조건 변경을 신청합니다.
2026년 07월 27일
수요기관 담당자: 김조달 (인)`
      },
      {
        id: 'res-3',
        title: 'MAS 2단계경쟁 제안서 서식 템플릿',
        ext: 'pdf',
        size: '120 KB',
        desc: '수요기관의 2단계경쟁 제안요청에 응모할 때 작성하는 가격 및 성능 제안서 표준 가이드입니다.',
        content: `===========================================================
[서식 3호] MAS 2단계경쟁 제안서
===========================================================
- 제안요청공고번호: REQ-2026-0899
- 제안업체: (주)글로벌기술
- 제안 금액: ₩ 85,000,000 (VAT 포함)
- 납품 제안 기한: 주문 후 10일 이내 (우수 조건)

[추가 제안 및 서비스]
 1. 무상 출장 점검 연 2회 추가 제공
 2. 기존 폐기물품 무상 수거 지원
 3. 에너지소비효율 1등급 제품 적용

본 제안 내용은 계약 체결 시 납품 조건으로 유효함을 확인합니다.`
      },
      {
        id: 'res-4',
        title: '2026 나라장터 종합쇼핑몰 종합 이용 가이드북',
        ext: 'pdf',
        size: '2.4 MB',
        desc: '조달청 발행 최신 종합쇼핑몰 법령, MAS 매뉴얼, 계약변경 및 전자검수 통합 지침서입니다.',
        content: `===========================================================
2026년도 나라장터 종합쇼핑몰 통합 업무 매뉴얼
===========================================================
제1장 나라장터 종합쇼핑몰 개요
제2장 수요기관 이용 지침 (납품요구, 2단계경쟁, 검수)
제3장 조달업체 계약 관리 (적격성평가, 자발적 가격인하)
제4장 분쟁 해결 및 지체상금 모의 계산 법령

[발행처] 대한민국 조달청 종합쇼핑몰 기획과`
      },
      {
        id: 'res-5',
        title: '검사·검수 완료 확인서 및 물품인수증 템플릿',
        ext: 'xlsx',
        size: '52 KB',
        desc: '현장 물품 수령 후 수량 및 동작 상태 확인을 위한 오프라인 검수 서식입니다.',
        content: `순번,물품명,규격,수량,검수결과,비고
1,사무용 책상,1400x700,10대,합격,이상없음
2,인간공학 의자,K-CHAIR,10대,합격,이상없음
,합계,,20대,,

검수일자: 2026-07-27
검수자: 수요기관 검수관 (서명)`
      }
    ]
  };

  // LocalStorage Bookmarks 초기화
  let bookmarks = JSON.parse(localStorage.getItem('portal_bookmarks') || '[]');

  // ==========================================================================
  // 2. DOM 요소 캡처
  // ==========================================================================
  const contrastToggleBtn = document.getElementById('contrastToggleBtn');
  const contrastText = document.getElementById('contrastText');
  const fontSizeUp = document.getElementById('fontSizeUp');
  const fontSizeDown = document.getElementById('fontSizeDown');
  const closeNoticeBtn = document.getElementById('closeNoticeBtn');
  const topNoticeBar = document.getElementById('topNoticeBar');

  const portalSearchInput = document.getElementById('portalSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const executeSearchBtn = document.getElementById('executeSearchBtn');
  const searchResultsDropdown = document.getElementById('searchResultsDropdown');
  const searchResultsList = document.getElementById('searchResultsList');
  const searchResultCount = document.getElementById('searchResultCount');
  const closeDropdownBtn = document.getElementById('closeDropdownBtn');

  const servicesGrid = document.getElementById('servicesGrid');
  const processStepper = document.getElementById('processStepper');
  const stepDetailCard = document.getElementById('stepDetailCard');

  const masCalcForm = document.getElementById('masCalcForm');
  const orgTypeSelect = document.getElementById('orgType');
  const itemCategorySelect = document.getElementById('itemCategory');
  const calcAmountInput = document.getElementById('calcAmount');
  const calcResultBox = document.getElementById('calcResultBox');

  const faqCategoryBar = document.getElementById('faqCategoryBar');
  const faqSearchInput = document.getElementById('faqSearchInput');
  const faqAccordion = document.getElementById('faqAccordion');

  const resourcesGrid = document.getElementById('resourcesGrid');

  const openBookmarkBtn = document.getElementById('openBookmarkBtn');
  const closeBookmarkBtn = document.getElementById('closeBookmarkBtn');
  const bookmarkDrawer = document.getElementById('bookmarkDrawer');
  const bookmarkList = document.getElementById('bookmarkList');
  const bookmarkCount = document.getElementById('bookmarkCount');
  const clearAllBookmarksBtn = document.getElementById('clearAllBookmarksBtn');

  const docPreviewModal = document.getElementById('docPreviewModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const closeModalFooterBtn = document.getElementById('closeModalFooterBtn');
  const modalDownloadBtn = document.getElementById('modalDownloadBtn');
  const toastContainer = document.getElementById('toastContainer');

  let activeModalDocId = null;
  let activeRole = 'demand';
  let activeStep = 1;
  let activeFaqCategory = 'all';

  // ==========================================================================
  // 3. 고대비 / 글자크기 / 공지 바 유틸리티
  // ==========================================================================
  // 상단 공지 바 닫기
  if (closeNoticeBtn && topNoticeBar) {
    closeNoticeBtn.addEventListener('click', () => {
      topNoticeBar.style.display = 'none';
    });
  }

  // 고대비 모드 전환
  if (contrastToggleBtn) {
    contrastToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      const isContrast = document.body.classList.contains('high-contrast');
      contrastText.textContent = isContrast ? '일반모드' : '고대비';
      showToast(isContrast ? '고대비 모드가 활성화되었습니다.' : '일반 모드로 전환되었습니다.');
    });
  }

  // 글자 크기 조절
  let fontMultiplier = 1;
  if (fontSizeUp && fontSizeDown) {
    fontSizeUp.addEventListener('click', () => {
      if (fontMultiplier < 1.25) {
        fontMultiplier += 0.05;
        document.documentElement.style.setProperty('--font-size-multiplier', fontMultiplier);
        showToast(`글자 크기 확대 (${Math.round(fontMultiplier * 100)}%)`);
      }
    });

    fontSizeDown.addEventListener('click', () => {
      if (fontMultiplier > 0.85) {
        fontMultiplier -= 0.05;
        document.documentElement.style.setProperty('--font-size-multiplier', fontMultiplier);
        showToast(`글자 크기 축소 (${Math.round(fontMultiplier * 100)}%)`);
      }
    });
  }

  // ==========================================================================
  // 4. 주요 서비스 카테고리 렌더링
  // ==========================================================================
  function renderServices() {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = PORTAL_DATA.services.map(srv => `
      <div class="service-card" id="${srv.id}">
        <div>
          <div class="service-card-header">
            <div class="service-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <span class="service-badge ${srv.badgeType}">${srv.badge}</span>
          </div>
          <h3 class="service-title">${srv.title}</h3>
          <p class="service-desc">${srv.desc}</p>
          <div class="service-tags">
            ${srv.tags.map(t => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
        </div>
        <button class="service-btn" onclick="openServiceDetail('${srv.id}')">
          <span>상세 안내 보기</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    `).join('');
  }

  window.openServiceDetail = function(srvId) {
    const srv = PORTAL_DATA.services.find(s => s.id === srvId);
    if (!srv) return;
    modalTitle.textContent = srv.title + ' 세부 안내';
    modalBody.innerHTML = srv.details + `
      <div style="margin-top:20px; padding:12px; background:#f0f9ff; border-radius:6px; font-size:0.875rem;">
        📌 관련 절차나 서식 조회가 필요하시면 포털 상단 검색창을 이용해 보세요.
      </div>
    `;
    modalDownloadBtn.style.display = 'none';
    docPreviewModal.hidden = false;
  };

  // ==========================================================================
  // 5. 이용 절차 가이드 (탭 & Stepper)
  // ==========================================================================
  const roleTabBtns = document.querySelectorAll('.role-tab-btn');
  roleTabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      roleTabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeRole = btn.dataset.role;
      activeStep = 1;
      renderWorkflow();
    });
  });

  function renderWorkflow() {
    const stepsData = PORTAL_DATA.workflows[activeRole];
    if (!stepsData || !processStepper || !stepDetailCard) return;

    // Stepper 버블 렌더링
    processStepper.innerHTML = stepsData.map(st => `
      <div class="step-item ${st.step === activeStep ? 'active' : ''}" onclick="selectStep(${st.step})">
        <div class="step-num">${st.step}</div>
        <div class="step-title">${st.title}</div>
      </div>
    `).join('');

    // 현재 선택된 단계의 상세 내용 렌더링
    const currentStep = stepsData.find(s => s.step === activeStep) || stepsData[0];
    const roleLabel = activeRole === 'demand' ? '수요기관' : '공급업체';

    stepDetailCard.innerHTML = `
      <div class="detail-header">
        <div class="detail-title-group">
          <span class="detail-badge">${roleLabel} Step ${currentStep.step}</span>
          <h3 class="detail-title">${currentStep.title}</h3>
        </div>
        <span style="font-size:0.85rem; color:#64748b;">단계 ${currentStep.step} / ${stepsData.length}</span>
      </div>

      <div class="detail-grid">
        <div>
          <h4 class="detail-section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            상세 개요 및 안내
          </h4>
          <p class="detail-desc-text">${currentStep.desc}</p>

          <h4 class="detail-section-title" style="margin-top:20px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            핵심 체크리스트
          </h4>
          <div class="checklist-box">
            ${currentStep.checklist.map(item => `
              <div class="check-item">
                <svg class="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${item}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="side-tips-box">
            <h4>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
              업무 꿀팁 (Tip)
            </h4>
            <p>${currentStep.tips}</p>
          </div>
        </div>
      </div>
    `;
  }

  window.selectStep = function(stepNum) {
    activeStep = stepNum;
    renderWorkflow();
  };

  // ==========================================================================
  // 6. MAS 2단계경쟁 자동 계산기 (시뮬레이터)
  // ==========================================================================
  function updateMasCalculator() {
    if (!calcAmountInput || !calcResultBox) return;

    const orgType = orgTypeSelect ? orgTypeSelect.value : 'central';
    const itemCat = itemCategorySelect ? itemCategorySelect.value : 'general';
    const amount = parseInt(calcAmountInput.value || '0', 10);

    // 기준 금액 설정 (중소기업자간 경쟁제품: 5천만원, 일반물품: 1억원)
    let threshold = 100000000; // 기본 1억원
    if (itemCat === 'sme') {
      threshold = 50000000;   // 5천만원
    }

    const isMandatory = amount >= threshold;
    const formattedAmt = amount.toLocaleString('ko-KR');
    const formattedThreshold = threshold.toLocaleString('ko-KR');

    if (isMandatory) {
      calcResultBox.innerHTML = `
        <div class="calc-status mandatory">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>MAS 2단계경쟁 "의무 대상" 입니다</span>
        </div>
        <p style="font-size:0.875rem; color:#475569;">
          구매 예정 금액(<strong>${formattedAmt}원</strong>)이 제안요청 기준금액(<strong>${formattedThreshold}원</strong>) 이상입니다.
        </p>
        <ul class="calc-detail-list">
          <li><strong>최저 제안요청 업체 수:</strong> 5개 이상 계약상대자 대상 필수 발송</li>
          <li><strong>제안서 제출기간:</strong> 최소 5일(영업일) 이상 부여</li>
          <li><strong>평가 방식:</strong> 종합평가방식(가격+성능) 또는 최고할인율 방식 중 선택</li>
          <li><strong>예상 절감 효과:</strong> 평균 5~10% 추가 가격 할인 가능</li>
        </ul>
      `;
    } else {
      calcResultBox.innerHTML = `
        <div class="calc-status optional">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <span>MAS 2단계경쟁 "예외 (직접 구매 가능)"</span>
        </div>
        <p style="font-size:0.875rem; color:#475569;">
          구매 예정 금액(<strong>${formattedAmt}원</strong>)이 기준금액(<strong>${formattedThreshold}원</strong>) 미만이므로 2단계경쟁 없이 쇼핑몰에서 <strong>즉시 납품요구</strong>가 가능합니다.
        </p>
        <ul class="calc-detail-list">
          <li>필요시 예산 절감을 위해 자율적으로 2단계경쟁을 실시할 수도 있습니다.</li>
        </ul>
      `;
    }
  }

  // 계산기 입력 이벤트 바인딩
  if (masCalcForm) {
    masCalcForm.addEventListener('input', updateMasCalculator);
    masCalcForm.addEventListener('change', updateMasCalculator);

    const amtChips = document.querySelectorAll('.btn-amt-chip');
    amtChips.forEach(chip => {
      chip.addEventListener('click', () => {
        calcAmountInput.value = chip.dataset.val;
        updateMasCalculator();
      });
    });
  }

  // ==========================================================================
  // 7. FAQ 아코디언 & 카테고리 필터
  // ==========================================================================
  function renderFaqs() {
    if (!faqAccordion) return;

    const searchTerm = faqSearchInput ? faqSearchInput.value.trim().toLowerCase() : '';

    const filteredFaqs = PORTAL_DATA.faqs.filter(faq => {
      const matchCat = (activeFaqCategory === 'all') || (faq.category === activeFaqCategory);
      const matchSearch = !searchTerm ||
        faq.question.toLowerCase().includes(searchTerm) ||
        faq.answer.toLowerCase().includes(searchTerm);
      return matchCat && matchSearch;
    });

    if (filteredFaqs.length === 0) {
      faqAccordion.innerHTML = `
        <div style="text-align:center; padding:40px; color:#64748b;">
          🔍 검색 조건에 일치하는 자주 묻는 질문이 없습니다.
        </div>
      `;
      return;
    }

    faqAccordion.innerHTML = filteredFaqs.map(faq => {
      const isBookmarked = bookmarks.some(b => b.id === faq.id);
      return `
        <div class="accordion-item" id="${faq.id}">
          <button class="accordion-header" onclick="toggleAccordion('${faq.id}')" aria-expanded="false">
            <span class="accordion-q-title">
              <span class="q-badge">Q</span>
              <span>${faq.question}</span>
            </span>
            <svg class="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="accordion-content">
            <div class="accordion-body">
              <p>${faq.answer}</p>
              <div class="faq-actions-bar">
                <button class="btn-bookmark ${isBookmarked ? 'saved' : ''}" onclick="toggleBookmark('${faq.id}', 'faq', '${escapeQuotes(faq.question)}')">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  <span>${isBookmarked ? '북마크 저장됨' : '북마크 저장'}</span>
                </button>
                <span style="font-size:0.75rem; color:#94a3b8;">도움이 되었나요? 👍 👎</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  window.toggleAccordion = function(faqId) {
    const item = document.getElementById(faqId);
    if (!item) return;
    const isActive = item.classList.contains('active');

    // 하나만 펼치기
    document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));

    if (!isActive) {
      item.classList.add('active');
    }
  };

  // FAQ 카테고리 필터 버튼
  if (faqCategoryBar) {
    const catBtns = faqCategoryBar.querySelectorAll('.faq-cat-btn');
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFaqCategory = btn.dataset.cat;
        renderFaqs();
      });
    });
  }

  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', renderFaqs);
  }

  // ==========================================================================
  // 8. 서식 및 자료실 렌더링 & 모의 다운로드
  // ==========================================================================
  function renderResources() {
    if (!resourcesGrid) return;

    resourcesGrid.innerHTML = PORTAL_DATA.resources.map(res => `
      <div class="resource-card" id="${res.id}">
        <div>
          <div class="resource-meta">
            <span class="ext-tag ext-${res.ext}">${res.ext}</span>
            <span class="file-size">${res.size}</span>
          </div>
          <h3 class="resource-title">${res.title}</h3>
          <p class="resource-desc">${res.desc}</p>
        </div>
        <div class="resource-btns">
          <button class="btn-sm-secondary" onclick="previewDocument('${res.id}')">미리보기</button>
          <button class="btn-sm-primary" onclick="downloadDocument('${res.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>다운로드</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  // 서식 미리보기 모달 열기
  window.previewDocument = function(resId) {
    const res = PORTAL_DATA.resources.find(r => r.id === resId);
    if (!res) return;

    activeModalDocId = resId;
    modalTitle.textContent = res.title + ' 미리보기';
    modalBody.innerHTML = `
      <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:16px; font-family:monospace; white-space:pre-wrap; font-size:0.875rem; color:#1e293b;">${res.content}</div>
      <p style="margin-top:12px; font-size:0.8rem; color:#64748b;">
        * 실제 파일 다운로드 시 텍스트/문서 형주 원본 템플릿이 로컬 장치로 직접 다운로드됩니다.
      </p>
    `;
    modalDownloadBtn.style.display = 'inline-block';
    docPreviewModal.hidden = false;
  };

  // 모의 파일 생성을 통한 실제 브라우저 다운로드 실행 (Blob 이용 - CORS 에러 완전 차단)
  window.downloadDocument = function(resId) {
    const res = PORTAL_DATA.resources.find(r => r.id === resId);
    if (!res) return;

    // Blob 파일 생성
    const blob = new Blob([res.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${res.title}.${res.ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`'${res.title}.${res.ext}' 다운로드가 완료되었습니다.`);
  };

  // 모달 닫기
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => docPreviewModal.hidden = true);
  if (closeModalFooterBtn) closeModalFooterBtn.addEventListener('click', () => docPreviewModal.hidden = true);
  if (modalDownloadBtn) {
    modalDownloadBtn.addEventListener('click', () => {
      if (activeModalDocId) downloadDocument(activeModalDocId);
      docPreviewModal.hidden = true;
    });
  }

  // ==========================================================================
  // 9. 통합 검색 엔진 (라이브 필터링 & 검색 결과 드롭다운)
  // ==========================================================================
  function performPortalSearch() {
    const query = portalSearchInput.value.trim();
    if (!query) {
      searchResultsDropdown.hidden = true;
      clearSearchBtn.hidden = true;
      return;
    }

    clearSearchBtn.hidden = false;
    const lowerQuery = query.toLowerCase();

    let results = [];

    // 1. 서비스 카테고리 검색
    PORTAL_DATA.services.forEach(s => {
      if (s.title.toLowerCase().includes(lowerQuery) || s.desc.toLowerCase().includes(lowerQuery) || s.tags.some(t => t.toLowerCase().includes(lowerQuery))) {
        results.push({
          type: 'service',
          typeLabel: '서비스',
          title: s.title,
          snippet: s.desc,
          targetId: 'services'
        });
      }
    });

    // 2. 이용절차 단계 검색
    ['demand', 'supplier'].forEach(role => {
      PORTAL_DATA.workflows[role].forEach(st => {
        if (st.title.toLowerCase().includes(lowerQuery) || st.desc.toLowerCase().includes(lowerQuery)) {
          results.push({
            type: 'process',
            typeLabel: role === 'demand' ? '수요기관절차' : '공급업체절차',
            title: `[${role === 'demand' ? '수요' : '공급'}] ${st.title}`,
            snippet: st.shortDesc,
            targetId: 'process'
          });
        }
      });
    });

    // 3. FAQ 검색
    PORTAL_DATA.faqs.forEach(f => {
      if (f.question.toLowerCase().includes(lowerQuery) || f.answer.toLowerCase().includes(lowerQuery)) {
        results.push({
          type: 'faq',
          typeLabel: 'FAQ',
          title: f.question,
          snippet: f.answer,
          targetId: 'faq'
        });
      }
    });

    // 4. 서식 자료실 검색
    PORTAL_DATA.resources.forEach(r => {
      if (r.title.toLowerCase().includes(lowerQuery) || r.desc.toLowerCase().includes(lowerQuery)) {
        results.push({
          type: 'resource',
          typeLabel: '자료실',
          title: r.title,
          snippet: r.desc,
          targetId: 'resources'
        });
      }
    });

    searchResultCount.textContent = results.length;

    if (results.length === 0) {
      searchResultsList.innerHTML = `
        <div style="padding:20px; text-align:center; color:#64748b; font-size:0.9rem;">
          '<strong>${escapeHtml(query)}</strong>'에 대한 검색 결과가 없습니다.
        </div>
      `;
    } else {
      searchResultsList.innerHTML = results.map(res => `
        <div class="search-item-result" onclick="navigateToResult('${res.targetId}')">
          <div class="search-item-title">
            <span class="type-tag ${res.type}">${res.typeLabel}</span>
            <span>${highlightText(res.title, query)}</span>
          </div>
          <div class="search-item-snippet">${highlightText(res.snippet, query)}</div>
        </div>
      `).join('');
    }

    searchResultsDropdown.hidden = false;
  }

  window.navigateToResult = function(targetId) {
    searchResultsDropdown.hidden = true;
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (portalSearchInput) {
    portalSearchInput.addEventListener('input', performPortalSearch);
    portalSearchInput.addEventListener('focus', () => {
      if (portalSearchInput.value.trim()) performPortalSearch();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      portalSearchInput.value = '';
      clearSearchBtn.hidden = true;
      searchResultsDropdown.hidden = true;
    });
  }

  if (closeDropdownBtn) {
    closeDropdownBtn.addEventListener('click', () => {
      searchResultsDropdown.hidden = true;
    });
  }

  // 추천 키워드 태그 클릭
  const tagChips = document.querySelectorAll('.tag-chip');
  tagChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const keyword = chip.dataset.keyword;
      portalSearchInput.value = keyword;
      performPortalSearch();
    });
  });

  // ==========================================================================
  // 10. 북마크 / 마이페이지 기능 (LocalStorage 연동)
  // ==========================================================================
  function updateBookmarkBadge() {
    if (bookmarkCount) bookmarkCount.textContent = bookmarks.length;
  }

  function renderBookmarks() {
    updateBookmarkBadge();
    if (!bookmarkList) return;

    if (bookmarks.length === 0) {
      bookmarkList.innerHTML = `
        <div style="text-align:center; padding:40px 10px; color:#64748b;">
          ⭐ 저장된 북마크가 없습니다.<br>FAQ나 서식에서 북마크를 추가해 보세요.
        </div>
      `;
      return;
    }

    bookmarkList.innerHTML = bookmarks.map(bm => `
      <div class="bookmark-item">
        <div>
          <div class="bookmark-title">${escapeHtml(bm.title)}</div>
          <span style="font-size:0.75rem; color:#94a3b8;">${bm.type.toUpperCase()} 저장 항목</span>
        </div>
        <button class="btn-remove-bm" onclick="removeBookmark('${bm.id}')" title="삭제">&times;</button>
      </div>
    `).join('');
  }

  window.toggleBookmark = function(id, type, title) {
    const existingIndex = bookmarks.findIndex(b => b.id === id);
    if (existingIndex > -1) {
      bookmarks.splice(existingIndex, 1);
      showToast('북마크에서 삭제되었습니다.');
    } else {
      bookmarks.push({ id, type, title });
      showToast('⭐ 북마크에 추가되었습니다.');
    }
    localStorage.setItem('portal_bookmarks', JSON.stringify(bookmarks));
    renderFaqs();
    renderBookmarks();
  };

  window.removeBookmark = function(id) {
    bookmarks = bookmarks.filter(b => b.id !== id);
    localStorage.setItem('portal_bookmarks', JSON.stringify(bookmarks));
    renderFaqs();
    renderBookmarks();
  };

  if (openBookmarkBtn) {
    openBookmarkBtn.addEventListener('click', () => {
      renderBookmarks();
      bookmarkDrawer.hidden = false;
    });
  }

  if (closeBookmarkBtn) {
    closeBookmarkBtn.addEventListener('click', () => {
      bookmarkDrawer.hidden = true;
    });
  }

  if (clearAllBookmarksBtn) {
    clearAllBookmarksBtn.addEventListener('click', () => {
      if (bookmarks.length === 0) return;
      bookmarks = [];
      localStorage.setItem('portal_bookmarks', JSON.stringify(bookmarks));
      renderFaqs();
      renderBookmarks();
      showToast('전체 북마크가 삭제되었습니다.');
    });
  }

  // ==========================================================================
  // 11. 토스트 알림 헬퍼
  // ==========================================================================
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
      <span>${escapeHtml(message)}</span>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3000);
  }

  // 유틸리티 함수
  function escapeQuotes(str) {
    return (str || '').replace(/'/g, "\\'");
  }

  function escapeHtml(str) {
    return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return escapeHtml(text).replace(regex, '<span class="highlight-match">$1</span>');
  }

  // ==========================================================================
  // 12. 포털 초기화 구동
  // ==========================================================================
  renderServices();
  renderWorkflow();
  updateMasCalculator();
  renderFaqs();
  renderResources();
  updateBookmarkBadge();
});
