/* GLOWLAB — 한/영 전환 (1단계: 화면 문구·카테고리·브랜드·상품명·매거진 제목)
   원문은 한국어로 두고, 영어 모드일 때 그려진 화면의 글자를 사전으로 바꿔요.
   (2단계에서 매거진 본문·진단 문항·상품 설명을 추가해요.) */
(function () {
  "use strict";
  const KB = window.KB;
  const S = KB.S;

  /* ---------- 1. 완전히 같은 문장 ---------- */
  const EX = {
    /* 공통·내비게이션 */
    "본문 바로가기": "Skip to content",
    "프로토타입 · 모든 상품·브랜드·리뷰는 가상 샘플이며, 실제 결제는 이뤄지지 않아요": "Prototype · All products, brands and reviews are fictional samples, and no real payment is made",
    "홈": "Home", "카테고리": "Categories", "뷰티 진단": "Diagnosis", "랭킹": "Ranking", "매거진": "Magazine", "브랜드": "Brands", "마이": "My",
    "성분, 상품, 브랜드 검색": "Search ingredients, products, brands",
    "GLOWLAB 홈": "GLOWLAB home", "주요 메뉴": "Main menu", "검색": "Search", "찜 목록": "Wishlist", "장바구니": "Cart", "하단 메뉴": "Bottom menu",
    "언어 전환 / Switch language": "Switch language",
    "‹ 뒤로": "‹ Back", "더보기 ›": "More ›", "전체보기 ›": "View all ›", "더보기": "More", "전체보기": "View all",
    "가상 브랜드": "Fictional brand",
    "GLOWLAB 프로토타입": "GLOWLAB prototype",
    "이 사이트의 상품·브랜드·가격·리뷰·사례는 모두 설명을 위해 만든 가상 샘플이며 실존 브랜드·제품과 무관합니다. 결제는 모의로 진행되고 실제 청구되지 않습니다. 뷰티 진단 결과는 참고용이며 의학적 진단이 아닙니다. 모든 정보는 이 기기의 브라우저에만 저장됩니다.": "Every product, brand, price, review and case on this site is a fictional sample made for demonstration and has no relation to real brands or products. Checkout is simulated and nothing is actually charged. Beauty diagnosis results are for reference only and are not medical diagnoses. All information is stored only in this device's browser.",

    /* 홈 */
    "나를 먼저 알면": "Know yourself first,", "뷰티가 쉬워져요": "and beauty gets easy",
    "퍼스널컬러·피부·두피 진단 3분. 결과에 맞춰 모든 화면이 바뀌어요.": "A 3-minute personal color, skin and scalp diagnosis. Every screen adapts to your results.",
    "무료 진단 시작": "Start free diagnosis",
    "겨울 속건조,": "Winter inner dryness,", "수분 아이템 모음": "a hydration item collection",
    "건성 피부를 위한 보습 크림·토너·마스크를 한눈에.": "Moisturizing creams, toners and masks for dry skin at a glance.",
    "건성 피부템 보기": "Shop dry-skin picks",
    "나라별 인기템,": "Popular items by country,", "글로벌 랭킹": "global ranking",
    "한국·일본·미국·중국·유럽·캐나다·멕시코·동남아, 나라마다 사랑받는 아이템이 달라요.": "Korea, Japan, USA, China, Europe, Canada, Mexico and Southeast Asia: every country loves different items.",
    "랭킹 보러가기": "See the ranking",
    "스킨케어": "Skincare", "메이크업": "Makeup", "헤어·두피": "Hair & scalp", "바디": "Body", "네일": "Nails", "남성": "Men", "차량·생활": "Car & living", "선케어": "Sun care",
    "향수": "Perfume", "이너뷰티": "Inner beauty", "주름 케어": "Wrinkle care", "헤어 디바이스": "Hair devices", "내 루틴": "My routine", "땀냄새": "Body odor",
    "내 뷰티 프로필 기반 추천": "Picks based on my beauty profile",
    "아래 상품은 내 진단 결과에 맞춰 정렬됐어요.": "The products below are sorted to match my diagnosis results.",
    "고민별 쇼핑": "Shop by concern", "땀냄새부터 차량·네일·헤어 디바이스까지": "From body odor to car, nails and hair devices",
    "땀냄새·체취": "Sweat & body odor", "데오드란트·바디워시·풋케어": "Deodorant, body wash, foot care",
    "겨울 손발·바디 각질": "Winter hands, feet & body peeling", "우레아·각질 케어·보습": "Urea, exfoliation, moisture",
    "목·얼굴 주름": "Neck & face wrinkles", "넥 크림·아이크림·세럼": "Neck cream, eye cream, serums",
    "차 안 냄새·습기": "Car odor & humidity", "방향제로 부족할 때": "When air fresheners aren't enough",
    "네일·페디큐어": "Nails & pedicure", "매니큐어·젤·케어·도구": "Polish, gel, care, tools",
    "드라이어·고데기·열 보호": "Dryers, irons, heat protection",
    "향수·프래그런스": "Perfume & fragrance", "향수·미스트·캔들·룸 스프레이": "Perfume, mist, candles, room spray",
    "이너뷰티·건강": "Inner beauty & health", "콜라겐·비타민·유산균 (가상 샘플)": "Collagen, vitamins, probiotics (fictional sample)",
    "나를 위한 추천": "Picks for me", "진단 결과 기반": "Based on your diagnosis",
    "이번 달 트렌드": "This month's trends", "샘플 콘텐츠": "Sample content",
    "스킨부스터 홈케어": "Skin booster home care", "집에서 하는 집중 앰플 루틴이 인기": "Intensive at-home ampoule routines are popular",
    "진정·시카 케어": "Soothing & cica care", "자극을 줄이는 장벽 케어가 일상으로": "Barrier care that reduces irritation becomes everyday",
    "두피도 스킨케어": "Scalp care is skincare too", "샴푸 + 두피 에센스로 타입별 관리": "Care by type with shampoo + scalp essence",
    "선케어 사계절화": "Year-round sun care", "겨울에도 바르는 가벼운 선케어": "Light sunscreen even in winter",
    "퍼스널컬러 메이크업": "Personal color makeup", "내 톤에 맞는 립·치크 고르기": "Choosing lips and cheeks that match my tone",
    "미니·휴대 사이즈": "Mini & travel sizes", "소용량으로 부담 없이 시도": "Try them with no pressure in small sizes",
    "오늘의 랭킹 TOP 5": "Today's ranking TOP 5", "한국 · 전체": "Korea · All",
    "남성 뷰티 🧔": "Men's beauty 🧔", "간단한 단계로 끝내는 그루밍": "Grooming done in a few simple steps",
    "트렌드·채널·성공 요인 한눈에": "Trends, channels and success factors at a glance",
    "브랜드관": "Brand hall", "지금 인기 있는 상품": "Popular right now", "한국 기준 인기순": "By popularity in Korea",
    "3분 진단으로 '나 맞춤' 쇼핑 시작 ✨": "Start shopping made for you with a 3-minute diagnosis ✨",
    "퍼스널컬러·피부·두피를 알려주면 추천·랭킹·검색 결과가 나에게 맞춰져요. 가입은 필요 없어요.": "Tell us your personal color, skin and scalp and recommendations, rankings and search adapt to you. No sign-up needed.",
    "무료 진단 시작하기": "Start the free diagnosis",

    /* 상품 목록 */
    "전체": "All", "상세 필터": "Filters", "피부 타입": "Skin type", "퍼스널컬러(메이크업)": "Personal color (makeup)", "두피 타입(헤어)": "Scalp type (hair)",
    "고민": "Concern", "가격": "Price", "1.5만원 미만": "Under ₩15,000", "1.5~2.5만원": "₩15,000–25,000", "2.5만원 이상": "₩25,000 and up",
    "총": "Total", "개": "items", "정렬": "Sort", "추천순": "Recommended", "인기순": "Popular", "낮은 가격순": "Price: low to high", "높은 가격순": "Price: high to low", "평점순": "Top rated",
    "소분류": "Subcategory",
    "🧴 스킨케어": "🧴 Skincare", "💄 메이크업": "💄 Makeup", "💆 헤어/두피": "💆 Hair & scalp", "🛁 바디": "🛁 Body", "🧔 남성": "🧔 Men", "💅 네일": "💅 Nails",
    "🚗 차량·생활": "🚗 Car & living", "🌸 향수·프래그런스": "🌸 Perfume & fragrance", "💊 이너뷰티·건강": "💊 Inner beauty & health",
    "✨ 내게 맞는 상품만 보기": "✨ Show only products that suit me",
    "✨ 진단하면 '내게 맞는 상품만' 볼 수 있어요": "✨ Diagnose to see only products that suit you",
    "내게 맞는 상품만 ✕": "Only products that suit me ✕", "내게 맞는 상품만 필터 해제": "Remove filter: only products that suit me",
    "내 컬러 추천": "Matches my color", "내 두피 추천": "Good for my scalp", "내 피부 추천": "Good for my skin", "내 고민 케어": "Targets my concern",
    "조건에 맞는 상품이 없어요.": "No products match.", "필터를 줄여 보세요.": "Try removing some filters.", "필터 초기화": "Reset filters",
    "내게 맞는 상품 모아보기": "See products that suit me", "내게 맞는 상품 보기": "See products that suit me",

    /* 랭킹 */
    "🏆 나라별 랭킹": "🏆 Ranking by country", "같은 상품도 나라마다 순위가 달라요 (가상 데이터)": "The same product ranks differently in each country (fictional data)", "국가": "Country",

    /* 상품 상세 */
    "찜하기": "Add to wishlist", "바로 구매": "Buy now", "사용 방법": "How to use", "주요 성분": "Key ingredients",
    "성분 이름을 누르면 쉬운 설명이 나와요.": "Tap an ingredient name for a simple explanation.",
    "리뷰 (샘플)": "Reviews (sample)", "함께 보면 좋은 상품": "You may also like",
    "용량": "Volume", "용량 선택": "Choose volume", "컬러": "Color", "컬러 선택": "Choose color", "구성": "Set", "구성 선택": "Choose set", "호수": "Shade", "호수 선택": "Choose shade", "향": "Scent", "향 선택": "Choose scent",
    "기본 용량": "Standard size", "대용량 (약 1.6배)": "Large size (about 1.6×)", "30ml": "30ml", "50ml": "50ml", "10매": "10 sheets", "20매": "20 sheets", "1개월분": "1 month", "2개월분": "2 months",
    "코랄 핑크": "Coral Pink", "로즈 우드": "Rose Wood", "베리 레드": "Berry Red", "누드 브라운": "Nude Brown", "클래식 레드": "Classic Red",
    "웜 브라운": "Warm Brown", "쿨 모브": "Cool Mauve", "뉴트럴 베이지": "Neutral Beige", "피치": "Peach", "코랄": "Coral", "로즈": "Rose",
    "체리 레드": "Cherry Red", "더스티 핑크": "Dusty Pink", "라벤더": "Lavender", "스카이 블루": "Sky Blue", "누드 베이지": "Nude Beige",
    "21호 라이트": "No. 21 Light", "23호 내추럴": "No. 23 Natural", "25호 베이지": "No. 25 Beige", "우디": "Woody", "플로럴": "Floral", "시트러스": "Citrus",
    "내 프로필 기준으로 특별히 맞는 포인트는 없어요. 다른 후보도 둘러보세요.": "Nothing in particular stands out for your profile. Take a look at other options too.",
    "✨ 진단하면 이 상품이 내게 맞는지 알려드려요 ›": "✨ Diagnose and we'll tell you if this product suits you ›",
    "무료배송": "Free shipping",
    "배송비 3,000원 (3만원 이상 무료)": "Shipping ₩3,000 (free over ₩30,000)",
    "이 제품군은 주요 성분 정보가 없는 샘플이에요.": "This product type is a sample with no key-ingredient information.",
    "이 상품은 가상 샘플이며 건강기능식품이 아니에요. 효능을 보증하지 않고, 실제 섭취 전에는 전문가와 상담해야 해요.": "This is a fictional sample and not a health functional food. No benefits are guaranteed; consult a professional before actually taking anything.",
    "섭취 시 유의사항": "Intake precautions",
    "이너뷰티 상품은 가상 샘플이며 건강기능식품이 아니에요. 실제 섭취 전에는 전문가와 상담하세요.": "Inner beauty products are fictional samples and not health functional foods. Consult a professional before actually taking anything.",
    "상품 없음": "Product not found", "상품을 찾을 수 없어요.": "We couldn't find that product.",
    "쇼핑하러 가기": "Go shopping",
    /* 리뷰 */
    "발림성이 좋아요. 끈적임이 거의 없어서 아침에도 부담 없이 써요.": "It spreads well. It's barely sticky, so I can use it comfortably in the morning too.",
    "저는 건성인데 겨울에도 당김이 덜해요. 재구매 의사 있어요.": "I have dry skin and it feels less tight even in winter. I'd buy it again.",
    "향이 은은하고 무난해요. 가격 대비 만족합니다.": "The scent is subtle and easy. Good value for the price.",
    "처음엔 반신반의했는데 꾸준히 쓰니 컨디션이 좋아졌어요.": "I was skeptical at first, but my condition improved with steady use.",
    "제형이 가볍고 흡수가 빨라요. 다만 용량이 조금 아쉬워요.": "The texture is light and absorbs fast. I just wish the size were a bit bigger.",
    "민감한 편인데 따가움 없이 사용했어요. (개인차 있을 수 있어요)": "My skin is sensitive but I used it with no stinging. (Results may vary by person.)",
    "색감이 사진보다 조금 연해요. 그래도 데일리로 쓰기 좋아요.": "The color is a bit lighter than in the photo, but it's great for everyday use.",
    "두피에 사용했더니 시원하고 개운해요.": "I used it on my scalp and it felt cool and fresh.",
    "기대보다는 평범했어요. 무난한 편입니다.": "It was more ordinary than I expected. Decent overall.",
    "하늘": "Sky", "민트초코": "Mint Choco", "복숭아": "Peach", "라떼": "Latte", "모카": "Mocha", "구름": "Cloud", "별빛": "Starlight", "레몬": "Lemon", "달콤": "Sweetie",

    /* 장바구니·결제·주문 */
    "🎉 무료배송 혜택 적용 중이에요": "🎉 Free shipping applied", "더 담으면 무료배송!": "more to get free shipping!",
    "상품 금액": "Subtotal", "배송비": "Shipping", "무료": "Free", "결제 예정 금액": "Total due", "쇼핑 계속하기": "Keep shopping",
    "수량 줄이기": "Decrease quantity", "수량 늘리기": "Increase quantity",
    "‹ 장바구니": "‹ Cart", "주문 / 결제": "Order / Checkout", "모의 결제 안내": "About simulated payment",
    "이 사이트는 프로토타입이라 실제로 결제되지 않아요. 카드번호 등 결제 정보는 입력하지 않으며, 아래 정보도 서버로 전송되지 않아요.": "This site is a prototype, so nothing is actually charged. Don't enter card numbers or other payment details; the information below isn't sent to any server either.",
    "받는 분 (연습용)": "Recipient (for practice)", "이름": "Name", "배송지 메모": "Delivery note", "결제 수단 (모의)": "Payment method (simulated)",
    "신용/체크카드": "Credit/debit card", "간편결제": "Easy pay", "무통장입금": "Bank transfer", "카드": "Card",
    "최종 결제 금액": "Final amount",
    "이 사이트가 실제 결제가 이뤄지지 않는 프로토타입임을 확인했어요.": "I understand this site is a prototype and no real payment is made.",
    "홍길동 (가명 가능)": "Hong Gil-dong (a pseudonym is fine)",
    "예: 문 앞에 놓아주세요 (주소는 입력하지 않아도 돼요)": "e.g. Please leave it at the door (no need to enter an address)",
    "모의 주문이 완료됐어요!": "Your simulated order is complete!", "주문 요약": "Order summary",
    "실제 결제·배송은 이뤄지지 않았어요.": "No real payment or delivery took place.", "주문내역 보기": "View order history", "모의 주문": "Simulated order",
    "장바구니가 비어 있어요.": "Your cart is empty.", "찜한 상품이 없어요.": "No wishlist items.", "하트를 눌러 담아 보세요.": "Tap the heart to add some.",

    /* 검색 */
    "최근 검색어": "Recent searches", "전체 삭제": "Clear all", "인기 검색어": "Popular searches", "검색어": "Search terms",
    "성분, 상품, 브랜드를 검색해 보세요": "Search ingredients, products and brands",
    "나이아신아마이드": "Niacinamide", "선크림": "Sunscreen", "두피": "Scalp", "쿠션": "Cushion", "히알루론산": "Hyaluronic acid", "레티놀": "Retinol", "립": "Lip",

    /* 진단 */
    "✨ 나를 알아가는 뷰티 진단": "✨ Get to know yourself: beauty diagnosis",
    "가입 없이 3가지를 진단하면 홈·랭킹·검색이 나에게 맞춰져요. 결과는 이 기기에만 저장돼요.": "Take 3 diagnoses with no sign-up and Home, Ranking and Search adapt to you. Results are stored only on this device.",
    "내 뷰티 프로필": "My beauty profile", "🗓️ 내 루틴 짜기": "🗓️ Plan my routine",
    "퍼스널컬러": "Personal color", "웜/쿨, 밝음/깊음으로 보는 나의 컬러 시즌": "Your color season by warm/cool and light/deep",
    "유·수분 균형과 민감도로 보는 내 피부": "Your skin by oil-water balance and sensitivity",
    "유분·민감도·모발 상태로 보는 내 두피": "Your scalp by oil, sensitivity and hair condition",
    "두피 타입": "Scalp type", "결과 보기": "View result", "다시 하기": "Retake", "시작하기": "Start", "진단": "Diagnosis", "결과": "Results",
    "진단 결과는 참고용이며 의학적 진단이 아니에요. 피부·두피 이상이 지속되면 전문의와 상담하세요.": "Diagnosis results are for reference only and are not medical diagnoses. If skin or scalp problems persist, see a specialist.",
    "진단 결과는 참고용이며 의학적 진단이 아니에요.": "Diagnosis results are for reference only and are not medical diagnoses.",
    "‹ 진단 목록": "‹ Diagnoses", "나의 퍼스널컬러는": "Your personal color is", "나의 피부 타입은": "Your skin type is", "나의 두피 타입은": "Your scalp type is",
    "잘 어울리는 컬러": "Colors that suit you", "피하면 좋은 컬러": "Colors to avoid", "추천 화장법": "Recommended makeup", "추천 립 컬러": "Recommended lip colors", "한 줄 팁": "Quick tips",
    "베이스": "Base", "치크": "Cheek", "아이": "Eye", "눈썹": "Brows",
    "내 컬러 추천 상품": "Products for my color", "내 피부 맞춤 추천": "Picks for my skin", "내 두피 맞춤 추천": "Picks for my scalp", "내 고민 맞춤 상품": "Products for my concerns",
    "☀️ 아침 루틴": "☀️ Morning routine", "🌙 저녁 루틴": "🌙 Evening routine", "도움이 되는 성분": "Helpful ingredients", "관리 포인트": "Care points",
    "🖼️ 내 결과 카드": "🖼️ My result card",
    "이미지는 이 기기에서만 만들어지고 어디에도 업로드되지 않아요. 이름 같은 개인정보도 들어가지 않아요.": "The image is made only on this device and is never uploaded anywhere. No personal information such as your name is included.",
    "공유하기": "Share", "이미지 저장": "Save image", "다시 진단하기": "Diagnose again",
    "퍼스널컬러 결과 카드 미리보기": "Personal color result card preview", "피부 타입 결과 카드 미리보기": "Skin type result card preview", "두피 타입 결과 카드 미리보기": "Scalp type result card preview",
    "🗓️ 이 결과로 루틴 짜기": "🗓️ Plan a routine from this result",
    "아침·저녁 단계별 상품을 골라 한 번에 담을 수 있어요 ›": "Pick products for each morning and evening step and add them all at once ›",
    "‹ 매거진": "‹ Magazine",

    /* 스타일 비교 */
    "🌏 한국 vs 일본": "🌏 Korea vs Japan", "비교할 나라를 골라 보세요. 일반적인 경향이며 개인·지역마다 달라요.": "Pick countries to compare. These are general tendencies and differ by person and region.",
    "🇯🇵 일본": "🇯🇵 Japan", "🇺🇸 미국": "🇺🇸 USA", "🇫🇷 프랑스": "🇫🇷 France", "🇰🇷 한국": "🇰🇷 Korea",
    "이렇게 활용해 보세요": "How to use this",
    "해외 스타일이 궁금하다면 내 퍼스널컬러에 맞는 컬러부터 골라 보세요. 스타일은 달라도 어울리는 색은 변하지 않아요.": "If you're curious about overseas styles, start by choosing colors that match your personal color. Styles differ, but the colors that suit you don't change.",
    "퍼스널컬러 진단": "Personal color diagnosis",
    "한국 vs 해외, 스타일링 비교": "Korea vs overseas: styling comparison",
    "나라를 골라 메이크업·스킨케어 성향을 비교해 보세요.": "Pick countries and compare makeup and skincare tendencies.",

    /* 브랜드 */
    "🏷️ 브랜드관": "🏷️ Brand hall", "모두 이 프로토타입을 위한 가상 브랜드예요": "All are fictional brands made for this prototype", "‹ 브랜드관": "‹ Brand hall",
    "진정·시카 전문": "Soothing & cica specialist", "더마 스킨케어": "Derma skincare", "컬러 메이크업": "Color makeup", "데일리 선케어": "Daily sun care", "두피 전문": "Scalp specialist",
    "수분·브라이트닝": "Hydration & brightening", "립 컬러 스튜디오": "Lip color studio", "바디 & 핸드": "Body & hand", "남성 그루밍": "Men's grooming", "차량·생활 케어": "Car & living care",
    "네일 스튜디오": "Nail studio", "이너뷰티·웰니스": "Inner beauty & wellness", "헤어 디바이스 ": "Hair devices", "향수·프래그런스 ": "Perfume & fragrance",
    "온실에서 기른 식물 성분으로 예민한 피부를 달래는 진정 케어 브랜드.": "A soothing care brand that calms sensitive skin with plant ingredients grown in a greenhouse.",
    "장벽·보습·기능성 성분을 균형 있게 담은 데일리 더마 라인.": "A daily derma line balancing barrier, moisture and functional ingredients.",
    "퍼스널컬러별 팔레트를 제안하는 컬러 메이크업 브랜드.": "A color makeup brand that suggests palettes by personal color.",
    "백탁·끈적임을 줄인 가벼운 선케어 전문 브랜드.": "A sun care specialist with light formulas that reduce white cast and stickiness.",
    "두피 타입별로 라인을 나눈 스칼프 케어 브랜드.": "A scalp care brand with lines split by scalp type.",
    "아침을 가볍게 시작하는 수분·톤 케어 아이템.": "Hydration and tone care items for a light start to the morning.",
    "계절별 립 컬러를 촘촘하게 나눈 틴트 브랜드.": "A tint brand with finely divided seasonal lip colors.",
    "향과 사용감에 집중한 바디·핸드 케어 라인.": "A body and hand care line focused on scent and feel.",
    "쉐이빙부터 스킨케어·두피까지, 간단한 단계로 끝내는 남성 그루밍 브랜드.": "A men's grooming brand covering shaving, skincare and scalp in a few simple steps.",
    "차 안의 습기·냄새·오염을 원인부터 정리하는 차량·생활 케어 브랜드.": "A car and living care brand that tackles in-car moisture, odor and dirt from the root cause.",
    "컬러 폴리시부터 케어·도구까지, 집에서 하는 셀프 네일 브랜드.": "A self-nail brand for home, from color polish to care and tools.",
    "드라이어·고데기·스타일러까지 열 손상을 줄이는 헤어 디바이스 브랜드.": "A hair device brand that reduces heat damage, from dryers to irons and stylers.",
    "향수부터 미스트·캔들·룸 스프레이까지, 일상에 향을 입히는 프래그런스 브랜드.": "A fragrance brand that scents everyday life, from perfume to mists, candles and room sprays.",
    "안에서부터 컨디션을 챙기는 이너뷰티·웰니스 브랜드. (가상 브랜드)": "An inner beauty and wellness brand that looks after your condition from within. (Fictional brand)",

    /* 마이페이지 */
    "내 프로필": "My profile", "최근 본": "Recently viewed", "주문내역": "Order history", "내 데이터": "My data",
    "프로필·찜·장바구니·주문내역은 이 기기의 브라우저에만 저장돼요. 로그인은 필요 없어요.": "Your profile, wishlist, cart and order history are stored only in this device's browser. No login needed.",
    "모든 데이터 초기화": "Reset all data", "주문내역이 없어요.": "No orders yet.",
    "프로필·찜·장바구니·주문내역을 모두 지울까요?": "Delete your profile, wishlist, cart and order history?",
    "아직 진단 전이에요": "No diagnosis yet",

    /* 루틴 */
    "🗓️ 나의 루틴 짜기": "🗓️ Plan my routine", "아침·저녁 순서대로 쓸 상품을 골라 한 번에 담을 수 있어요.": "Pick products in morning and evening order and add them all at once.",
    "내 진단 결과로 짠 루틴": "Routine built from my diagnosis",
    "피부·두피 진단과 고민에 맞는 상품을 단계별로 골랐어요. 마음에 안 들면 '다른 상품'으로 바꿔 보세요.": "We picked products for each step to match your skin and scalp diagnosis and concerns. Don't like one? Swap it with 'Other pick'.",
    "지금은 인기 상품으로 기본 루틴을 보여드려요. 진단하면 내 피부·고민에 맞게 다시 짜 드려요.": "For now we show a basic routine of popular products. Diagnose and we'll rebuild it for your skin and concerns.",
    "피부 진단하고 맞춤 루틴 받기": "Diagnose my skin and get a custom routine",
    "진단 없이도 기본 루틴을 볼 수 있어요. 진단하면 더 정확해져요 ›": "You can see a basic routine without diagnosing. Diagnose for a more accurate one ›",
    "클렌징": "Cleansing", "스킨·토너": "Skin & toner", "세럼·앰플": "Serum & ampoule", "아이케어": "Eye care", "크림": "Cream", "목 케어": "Neck care", "마스크팩": "Sheet mask",
    "각질 케어": "Exfoliation", "풋케어": "Foot care", "체취·데오": "Body odor & deo", "샴푸": "Shampoo", "두피 케어": "Scalp care",
    "아침엔 순하게. 물 세안이나 약산성 클렌저로 가볍게 씻어요.": "Keep mornings gentle. Rinse with water or a mild acidic cleanser.",
    "메이크업과 자외선 차단제를 꼼꼼히 지워 주세요.": "Remove makeup and sunscreen thoroughly.",
    "결을 정돈하고 다음 단계가 잘 스며들게 도와요.": "Smooths the skin and helps the next step absorb.",
    "내 고민에 맞는 활성 성분을 더하는 단계예요.": "The step that adds active ingredients for your concerns.",
    "눈가는 피부가 얇아서 가볍게 두드려 흡수시켜요.": "The eye area is thin-skinned, so pat it in gently.",
    "수분을 가두는 마무리 보습 단계예요.": "The finishing moisturizing step that locks in hydration.",
    "얼굴 크림을 바른 뒤 목까지 아래→위로 쓸어 올려 발라요.": "After face cream, sweep it up over the neck from bottom to top.",
    "아침 루틴의 마지막. 외출 30분 전에 바르고, 오래 밖에 있으면 덧발라요.": "The last step of the morning routine. Apply 30 minutes before going out and reapply if you stay out long.",
    "주 2~3회, 저녁 세안 후 토너 다음에 붙여요.": "2–3 times a week, after toner following your evening cleanse.",
    "손·발·팔꿈치처럼 거친 곳에 주 1~2회만 써요.": "Use only 1–2 times a week on rough spots like hands, feet and elbows.",
    "씻은 뒤 물기를 닦고 발뒤꿈치까지 꼼꼼히 발라요.": "After washing, dry off and apply thoroughly, even on the heels.",
    "샤워 후 물기를 완전히 말린 뒤 바르면 효과가 오래가요.": "Apply after drying completely post-shower and it lasts longer.",
    "두피를 손끝으로 문지르며 감고 충분히 헹궈요.": "Wash by rubbing the scalp with your fingertips and rinse well.",
    "샴푸 후 두피에 바르고 가볍게 마사지해요.": "Apply to the scalp after shampooing and massage lightly.",
    "📅 주 1~3회 스페셜 케어": "📅 Special care 1–3 times a week", "＋ 나만의 추가 케어": "＋ My extra care",
    "진단에서 고른 고민·두피 타입에 맞춰 더했어요.": "Added to match the concerns and scalp type from your diagnosis.",
    "다른 상품": "Other pick", "담기": "Add", "루틴 전체 담기": "Add whole routine",
    "루틴은 참고용 예시이며 의학적 조언이 아니에요. 새 제품은 팔 안쪽에 먼저 테스트하고, 피부 이상이 있으면 사용을 멈추고 전문의와 상담하세요.": "Routines are reference examples, not medical advice. Test new products on your inner arm first, and if your skin reacts, stop using them and see a specialist.",

    /* 매거진 */
    "📖 매거진": "📖 Magazine", "뷰티 트렌드와 시장 이야기를 가볍게 읽어요 (샘플 콘텐츠)": "A light read on beauty trends and market stories (sample content)",
    "인플루언서": "Influencers", "유통채널": "Distribution channels", "소비자 트렌드": "Consumer trends", "가이드": "Guides", "인터랙티브": "Interactive",
    "한국 뷰티 인플루언서, 어떤 유형이 있을까?": "Korean beauty influencers: what types are there?",
    "콘텐츠 스타일로 보는 5가지 유형과 똑똑하게 보는 법": "Five types by content style and how to watch them wisely",
    "해외 뷰티 인플루언서는 무엇이 다를까?": "How are overseas beauty influencers different?",
    "다양한 피부 톤·성분 중심 콘텐츠가 강한 해외 크리에이터들": "Overseas creators strong in diverse skin tones and ingredient-focused content",
    "국내 뷰티 유통채널, 한눈에 정리": "Korean beauty distribution channels at a glance",
    "어디서 사느냐에 따라 달라지는 가격·경험·타깃": "Price, experience and target vary by where you buy",
    "해외 뷰티 유통채널, 지역별로 보면": "Overseas beauty distribution channels by region",
    "미국·일본·중국·동남아·유럽의 대표적인 판매 경로": "Typical sales routes in the USA, Japan, China, Southeast Asia and Europe",
    "국내 뷰티 소비자는 이렇게 쇼핑해요": "How Korean beauty consumers shop",
    "성분을 읽고, 리뷰를 비교하고, 나에게 맞는 걸 찾는 사람들": "People who read ingredients, compare reviews and find what suits them",
    "해외 뷰티 소비자의 특성, 지역별 비교": "Overseas beauty consumers: a regional comparison",
    "같은 K-Beauty라도 반응 포인트는 다르다": "Even for the same K-Beauty, what resonates differs",
    "K-Beauty 해외 진출, 성공 요인 6가지": "K-Beauty overseas expansion: 6 success factors",
    "특정 브랜드가 아닌 '공통 패턴'으로 정리했어요": "Summarized as 'common patterns', not specific brands",
    "해외 현지 채널 입점, 이렇게 준비해요": "How to prepare for entering overseas local channels",
    "입점 전·중·후 단계별 성공 요인": "Success factors before, during and after entry",
    "제품 성공·실패 사례 패턴 (가상 사례)": "Product success and failure patterns (fictional cases)",
    "실제 브랜드가 아닌, 학습용 가상 사례로 요인을 비교해요": "Compare factors using fictional cases for learning, not real brands",
    "퍼스널컬러 4계절, 한눈에 보기": "The 4 personal color seasons at a glance",
    "봄 웜 · 여름 쿨 · 가을 웜 · 겨울 쿨": "Spring Warm · Summer Cool · Autumn Warm · Winter Cool",
    "피부 타입별 기본 루틴 가이드": "Basic routine guide by skin type",
    "단계를 늘리기보다 '내 피부에 맞게' 줄이고 더하기": "Rather than adding steps, trim and add 'to suit your skin'",
    "남성 뷰티, 이 정도면 충분해요": "Men's beauty: this much is enough",
    "세안·보습·선케어 3단계 + 면도 후 케어": "3 steps of cleansing, moisture and sun care + after-shave care",
    "땀냄새·체취, 원인부터 관리까지": "Sweat and body odor: from cause to care",
    "땀 자체보다 '땀 + 세균 + 습기'가 만드는 냄새 잡기": "Tackling odor made by 'sweat + bacteria + humidity', not sweat itself",
    "겨울철 손발 각질, 이렇게 관리해요": "How to care for winter hand and foot peeling",
    "불리고 → 부드럽게 정돈하고 → 보습으로 잠그기": "Soften → smooth gently → lock in with moisture",
    "목·얼굴 주름, 부위별 케어 가이드": "Neck and face wrinkles: a care guide by area",
    "이마·눈가·팔자·목은 피부 두께도, 필요한 케어도 달라요": "Forehead, eye area, smile lines and neck differ in skin thickness and needed care",
    "차 안 냄새, 방향제로 해결이 안 될 때": "Car odor when an air freshener isn't enough",
    "향으로 덮지 말고 원인부터 찾아 없애기": "Don't cover it with scent; find and remove the cause first",
    "네일 제품 종류, 한눈에 정리": "Nail product types at a glance",
    "매니큐어·젤·케어·도구·페디큐어까지": "From polish, gel, care and tools to pedicure",
    "헤어 디바이스 고르기와 열 손상 관리": "Choosing hair devices and managing heat damage",
    "드라이어·판형 스트레이트너·아이론·멀티 스타일러 비교": "Comparing dryers, flat straighteners, irons and multi stylers",
    "향수·프래그런스, 처음 고를 때 가이드": "Perfume & fragrance: a first-time buying guide",
    "농도, 노트, 뿌리는 위치까지 한눈에": "Concentration, notes and where to spray at a glance",
    "이너뷰티, 이렇게 접근해요": "How to approach inner beauty",
    "화장품과 함께 보는 '안에서부터' 케어, 그리고 주의할 점": "'From-within' care alongside cosmetics, and what to watch out for",
    "두피 타입별 관리 기본기": "Scalp care basics by type", "얼굴만큼 중요한 두피 컨디션": "Scalp condition matters as much as your face",
    "찾으시는 페이지가 없어요.": "We couldn't find that page.", "홈으로": "Back to home",
    "일반 정보 준비 중이에요.": "General information is coming soon.",
    "가상 일러스트": "Fictional illustration", "이어서 읽기": "Keep reading", "가장 가까운 것을 골라 주세요.": "Pick the closest one.",
    "요즘 가장 신경 쓰이는 피부 고민은?": "What skin concerns bother you most these days?",
    "여러 개 선택할 수 있어요. (선택 안 해도 돼요)": "You can pick several. (Or none.)",
    "‹ 이전": "‹ Previous", "최근 본 상품이 없어요.": "No recently viewed products.", "둘러보기": "Browse", "찜": "Wishlist", "주문": "Order",
    "받는 분 이름을 입력해 주세요.": "Please enter the recipient's name.",
    "프로토타입 안내 확인에 체크해 주세요.": "Please tick the prototype notice checkbox.",
    "나의 퍼스널컬러": "My personal color", "나의 피부 타입": "My skin type", "나의 두피 타입": "My scalp type",
    "나에게 맞는 두피 케어": "Scalp care that suits me",
    "GLOWLAB에서 두피 타입에 맞는 샴푸·두피 케어를 골라 보세요.": "Pick shampoos and scalp care that match your scalp type at GLOWLAB.",
    "GLOWLAB 뷰티 진단 · 가상 프로토타입 · 참고용 결과예요": "GLOWLAB Beauty Diagnosis · Fictional prototype · For reference only",
    "GLOWLAB 뷰티 진단 결과": "GLOWLAB beauty diagnosis result",
    "피부 타입 진단": "Skin type diagnosis", "두피 타입 진단": "Scalp type diagnosis", "스킨케어 성향": "Skincare tendencies",
    "K-Beauty 사례": "K-Beauty cases", "스타일링 비교": "Styling comparison", "주문서": "Order form", "페이지 없음": "Page not found", "헤어": "Hair",
    "오류": "Error", "화면을 그리는 중 문제가 생겼어요.": "Something went wrong while drawing the screen.",

    /* 토스트 */
    "찜 목록에 담았어요 ♥": "Added to wishlist ♥", "찜을 해제했어요": "Removed from wishlist", "장바구니에 담았어요 🛒": "Added to cart 🛒",
    "결과 카드를 저장했어요 🖼️": "Result card saved 🖼️", "공유가 안 되는 기기라 이미지로 저장했어요": "Sharing isn't supported here, so the image was saved",
    "공유했어요 ✨": "Shared ✨", "초기화했어요": "Reset done", "진단 완료! 결과를 확인해 보세요 ✨": "Diagnosis complete! Check your result ✨",

    /* 문서 제목 */
    "GLOWLAB · 나를 먼저 아는 뷰티 쇼핑": "GLOWLAB · Beauty shopping that knows you first",
    "퍼스널컬러·피부·두피를 진단하면 모든 화면이 나에게 맞춰지는 뷰티 쇼핑 프로토타입": "A beauty shopping prototype where every screen adapts to you after a personal color, skin and scalp diagnosis",
    "퍼스널컬러 결과": "Personal color result", "피부 타입 결과": "Skin type result", "두피 타입 결과": "Scalp type result", "나의 루틴": "My routine", "주문 완료": "Order complete", "주문 / 결제 ": "Order / Checkout",
  };

  /* ---------- 2. 상품·브랜드·성분 이름 ---------- */
  const PN = ["센텔라 진정 토너|Centella Calming Toner", "히알루론 수분 토너|Hyaluron Hydrating Toner", "어성초 클리어 토너|Houttuynia Clear Toner", "나이아신 브라이트닝 세럼|Niacin Brightening Serum", "레티놀 0.1 나이트 세럼|Retinol 0.1 Night Serum", "PDRN 스킨부스터 앰플|PDRN Skin Booster Ampoule", "BHA 모공 클리어 세럼|BHA Pore Clear Serum", "세라마이드 장벽 크림|Ceramide Barrier Cream", "수분 젤 크림|Hydrating Gel Cream", "시카 리페어 크림|Cica Repair Cream", "약산성 젤 클렌저|Mild Acidic Gel Cleanser", "딥 클렌징 오일|Deep Cleansing Oil", "무기자차 선크림 SPF50+|Mineral Sunscreen SPF50+", "톤업 선에센스|Tone-up Sun Essence", "워터프루프 스포츠 선스틱|Waterproof Sports Sun Stick", "수분 시트 마스크 10매|Hydrating Sheet Mask 10 pcs", "쿨링 시카 마스크|Cooling Cica Mask", "글로우 쿠션 웜베이지|Glow Cushion Warm Beige", "글로우 쿠션 쿨핑크|Glow Cushion Cool Pink", "매트 블러 틴트 코랄|Matte Blur Tint Coral", "벨벳 틴트 로즈|Velvet Tint Rose", "벨벳 틴트 브릭|Velvet Tint Brick", "글로시 립 버건디|Glossy Lip Burgundy", "데일리 무드 아이 팔레트 웜브라운|Daily Mood Eye Palette Warm Brown", "뮤트 아이 팔레트 쿨모브|Muted Eye Palette Cool Mauve", "피치 블러셔|Peach Blusher", "라벤더 핑크 블러셔|Lavender Pink Blusher", "톤온톤 립밤|Tone-on-Tone Lip Balm", "두피 쿨링 샴푸|Scalp Cooling Shampoo", "약산성 순한 샴푸|Mild Acidic Gentle Shampoo", "보습 영양 샴푸|Moisture Nourishing Shampoo", "비듬 케어 샴푸|Dandruff Care Shampoo", "모발 볼륨 케어 샴푸|Hair Volume Care Shampoo", "두피 진정 에센스|Scalp Calming Essence", "두피 볼륨 앰플|Scalp Volume Ampoule", "노워시 헤어 트리트먼트|No-Wash Hair Treatment", "피지 밸런스 스케일러|Sebum Balance Scaler", "시어 모이스처 바디로션|Shea Moisture Body Lotion", "시트러스 바디워시|Citrus Body Wash", "약산성 센서티브 바디워시|Mild Acidic Sensitive Body Wash", "시카 핸드크림 3종|Cica Hand Cream Set of 3", "나이트 핸드마스크|Night Hand Mask", "쿨링 바디 미스트|Cooling Body Mist", "비타민C 브라이트닝 크림|Vitamin C Brightening Cream", "올인원 에센스 로션|All-in-One Essence Lotion", "오일컨트롤 스킨|Oil Control Skin Toner", "수분 진정 크림|Hydrating Calming Cream", "딥클린 폼클렌저|Deep Clean Foam Cleanser", "저자극 쉐이빙 젤|Low-Irritation Shaving Gel", "애프터쉐이브 진정 밤|After-Shave Calming Balm", "데일리 선크림 SPF50+|Daily Sunscreen SPF50+", "톤업 BB 크림|Tone-up BB Cream", "컨실러 스틱|Concealer Stick", "두피 쿨링 샴푸 포맨|Scalp Cooling Shampoo For Men", "탈모 증상 완화 샴푸 포맨|Hair Loss Symptom Relief Shampoo For Men", "내추럴 홀드 스타일링 왁스|Natural Hold Styling Wax", "데오드란트 스틱|Deodorant Stick", "롤온 데오드란트 (알루미늄 프리)|Roll-on Deodorant (Aluminum-Free)", "체취 케어 바디워시|Body Odor Care Body Wash", "데오 바디 미스트|Deo Body Mist", "풋 데오 스프레이|Foot Deo Spray", "우레아 풋크림|Urea Foot Cream", "발뒤꿈치 각질 양말팩|Heel Peeling Sock Pack", "핸드 각질 케어 밤|Hand Exfoliating Care Balm", "바디 스크럽|Body Scrub", "우레아 바디로션|Urea Body Lotion", "AHA 바디 젤|AHA Body Gel", "펩타이드 넥 크림|Peptide Neck Cream", "넥 리프팅 마사지 밤|Neck Lifting Massage Balm", "레티놀 아이크림|Retinol Eye Cream", "아데노신 탄력 세럼|Adenosine Firming Serum", "이마·팔자 주름 케어 패치|Forehead & Smile-Line Wrinkle Care Patch", "차량용 냄새 분해 탈취 스프레이|Car Odor-Decomposing Deodorizing Spray", "차량용 활성탄 탈취백|Car Activated Charcoal Deodorizing Bag", "차량용 에어컨 클리너 폼|Car A/C Cleaner Foam", "차량용 제습제|Car Dehumidifier", "차량용 소형 공기청정기|Compact Car Air Purifier", "시트·카펫 섬유 탈취 클리너|Seat & Carpet Fabric Deodorizing Cleaner", "컬러 매니큐어 코랄|Color Nail Polish Coral", "컬러 매니큐어 라일락|Color Nail Polish Lilac", "컬러 매니큐어 브릭|Color Nail Polish Brick", "컬러 매니큐어 버건디|Color Nail Polish Burgundy", "베이스&탑코트 2in1|Base & Top Coat 2-in-1", "큐티클 오일 펜|Cuticle Oil Pen", "아세톤프리 네일 리무버|Acetone-Free Nail Remover", "네일 파일·버퍼 세트|Nail File & Buffer Set", "젤 네일 스티커|Gel Nail Stickers", "셀프 젤네일 LED 램프|Self Gel Nail LED Lamp", "페디큐어 셀프 키트|Pedicure Self Kit", "풋 폴리시 코랄|Foot Polish Coral", "발톱 영양 오일|Toenail Nourishing Oil", "이온 헤어드라이어|Ionic Hair Dryer", "판형 스트레이트너|Flat Straightener", "32mm 웨이브 아이론|32mm Wave Iron", "멀티 스타일러|Multi Styler", "두피 마사지기|Scalp Massager", "열보호 에센스|Heat Protection Essence", "열보호 스프레이|Heat Protection Spray", "오 드 퍼퓸 플로럴 코튼|Eau de Parfum Floral Cotton", "오 드 퍼퓸 시트러스 우드|Eau de Parfum Citrus Wood", "오 드 퍼퓸 머스크 앰버|Eau de Parfum Musk Amber", "향수 미니 샘플 4종 세트|Perfume Mini Sample Set of 4", "솔리드 퍼퓸 롤온|Solid Perfume Roll-on", "헤어 퍼퓸 미스트|Hair Perfume Mist", "바디 미스트 프레쉬 리넨|Body Mist Fresh Linen", "룸 스프레이 우디 포레스트|Room Spray Woody Forest", "패브릭 퍼퓸 스프레이|Fabric Perfume Spray", "소이 캔들 앰버 무드|Soy Candle Amber Mood", "리드 디퓨저 그린 티|Reed Diffuser Green Tea", "차량용 클립 방향제|Car Clip Air Freshener", "차량용 고체 방향제|Car Solid Air Freshener", "저분자 콜라겐 스틱|Low-Molecular Collagen Stick", "히알루론산 이너 앰플|Hyaluronic Inner Ampoule", "비타민C 데일리 정|Vitamin C Daily Tablet", "멀티비타민&미네랄|Multivitamin & Mineral", "프로바이오틱스 유산균|Probiotics Lactobacillus", "비오틴 헤어&네일|Biotin Hair & Nail", "마그네슘 슬립 케어|Magnesium Sleep Care"];

  const BR = ["달빛온실|Moonlit Greenhouse", "하루결|Harugyeol", "로지앤모어|Rosy & More", "미네랄웨이브|Mineral Wave", "스칼프로그|Scalp Log", "모닝글로우|Morning Glow", "소다핑크|Soda Pink", "오롯|Orot", "맨즈랩|Men's Lab", "드라이브온|Drive On", "네일룸|Nail Room", "스타일웍스|Style Works", "아로마포레|Aroma Forêt", "이너글로우|Inner Glow"];

  const ING = ["나이아신아마이드|Niacinamide", "비타민C|Vitamin C", "센텔라|Centella", "판테놀|Panthenol", "알로에|Aloe", "히알루론산|Hyaluronic acid", "세라마이드|Ceramide", "스쿠알란|Squalane", "레티놀|Retinol", "살리실산|Salicylic acid", "티트리|Tea tree", "징크옥사이드|Zinc oxide", "글리세린|Glycerin", "토코페롤|Tocopherol", "호호바오일|Jojoba oil", "카페인|Caffeine", "비오틴|Biotin", "덱스판테놀|Dexpanthenol", "징크피리치온|Zinc pyrithione", "멘톨|Menthol", "시어버터|Shea butter", "시트러스오일|Citrus oil", "펩타이드|Peptide", "아데노신|Adenosine", "우레아|Urea", "락틱애씨드|Lactic acid", "글리콜산|Glycolic acid", "징크리시놀리에이트|Zinc ricinoleate", "명반|Alum", "녹차추출물|Green tea extract", "콜라겐|Collagen", "프로바이오틱스|Probiotics", "비타민D|Vitamin D", "아연|Zinc", "마그네슘|Magnesium"];

  /* 카테고리·소분류 이름 */
  const CAT = ["스킨케어|Skincare", "메이크업|Makeup", "헤어/두피|Hair/Scalp", "바디|Body", "남성|Men", "네일|Nails", "차량·생활|Car & living", "향수·프래그런스|Perfume & fragrance", "이너뷰티·건강|Inner beauty & health"];
  const SUB = ["스킨/토너|Skin/Toner", "세럼/앰플|Serum/Ampoule", "크림|Cream", "클렌징|Cleansing", "선케어|Sun care", "마스크팩|Sheet mask", "아이케어|Eye care", "목 케어|Neck care",
    "베이스|Base", "립|Lip", "아이|Eye", "치크|Cheek", "샴푸|Shampoo", "두피 케어|Scalp care", "트리트먼트|Treatment", "헤어 디바이스|Hair devices", "열 보호·케어|Heat protection & care",
    "바디워시|Body wash", "바디로션|Body lotion", "핸드케어|Hand care", "체취·데오|Body odor & deo", "풋케어|Foot care", "각질 케어|Exfoliation",
    "스킨케어|Skincare", "쉐이빙|Shaving", "베이스·톤업|Base & tone-up", "샴푸·두피|Shampoo & scalp", "스타일링|Styling",
    "매니큐어|Nail polish", "젤 스티커·팁|Gel stickers & tips", "네일 케어|Nail care", "리무버|Remover", "도구·디바이스|Tools & devices", "페디큐어|Pedicure",
    "탈취·냄새 제거|Deodorizing & odor removal", "에어컨·공기|A/C & air", "시트·실내 클리닝|Seat & interior cleaning", "차량 방향제|Car air fresheners",
    "향수|Perfume", "바디·헤어 미스트|Body & hair mist", "고체·롤온 퍼퓸|Solid & roll-on perfume", "룸·섬유 향|Room & fabric scent", "디퓨저·캔들|Diffusers & candles",
    "콜라겐·탄력|Collagen & firmness", "비타민·미네랄|Vitamins & minerals", "유산균|Probiotics", "헤어·네일 영양|Hair & nail nutrition", "수면·이완|Sleep & relaxation"];

  /* ---------- 3. 조각 단위로 바꾸는 말(짧은 글자에만) ---------- */
  const TOK = [
    "봄 웜|Spring Warm", "여름 쿨|Summer Cool", "가을 웜|Autumn Warm", "겨울 쿨|Winter Cool",
    "복합성|Combination", "민감성|Sensitive", "건성|Dry", "지성|Oily", "중성|Normal", "비듬성|Flaky", "모발 약화|Thinning hair", "피부|skin", "두피|scalp",
    "트러블|Breakouts", "칙칙함|Dullness", "탄력·주름|Firmness & wrinkles", "홍조·민감|Redness & sensitivity", "건조·속당김|Dryness", "자외선|UV", "체취·땀냄새|Body odor & sweat", "각질·거침|Rough & flaky",
    "한국|Korea", "일본|Japan", "미국|USA", "중국|China", "유럽|Europe", "캐나다|Canada", "멕시코|Mexico", "오세아니아|Oceania", "동남아|Southeast Asia", "프랑스|France",
    "기본 용량|Standard size", "대용량 (약 1.6배)|Large size (about 1.6×)",
    "신용/체크카드|Credit/debit card", "간편결제|Easy pay", "무통장입금|Bank transfer",
    "고민|concern", "인기지수|popularity", "털·제모|Hair & shaving", "스무스랩|Smooth Lab", "컬러온|Color On",
  ];
  [].concat(PN, BR, ING, CAT, SUB).forEach((r) => TOK.push(r));

  /* 사전 만들기 */
  const MAP = Object.assign({}, EX);
  [].concat(PN, BR, ING, CAT, SUB).forEach((r) => { const a = r.split("|"); if (!(a[0] in MAP)) MAP[a[0]] = a[1]; });
  KB.EN_NAME = {}; // 상품 id → 영어 이름 (검색용)
  PN.forEach((r, i) => { KB.EN_NAME[i + 1] = r.split("|")[1]; });
  const TOKS = TOK.map((r) => r.split("|")).sort((a, b) => b[0].length - a[0].length);

  /* ---------- 4. 숫자가 들어간 문장 ---------- */
  const won = (n) => "₩" + n;
  const PAT = [
    /* 장바구니·주문 줄: 상품명 (옵션) × 수량 */
    [/^(.+) × (\d+)$/, (m) => { const a = tr(m[1]); if (!/[가-힣]/.test(a)) return a + " × " + m[2]; const o = m[1].match(/^(.*) \(([^()]+)\)$/); return o ? tr(o[1]) + " (" + tr(o[2]) + ") × " + m[2] : a + " × " + m[2]; }],
    [/^₩?(\d[\d,]*)원? 주문하기$/, (m) => "Place order · " + won(m[1])],
    [/^₩?(\d[\d,]*)원? 모의 결제하기$/, (m) => "Pay " + won(m[1]) + " (simulated)"],
    [/^([\d.]+) · (.+) 인기지수 (\d+)$/, (m) => m[1] + " · " + tr(m[2]) + " popularity " + m[3]],
    [/^([\d.]+) · 리뷰 ([\d,]+)개 \(샘플\)$/, (m) => m[1] + " · " + m[2] + " reviews (sample)"],
    [/^([\d,]+)개 리뷰$/, (m) => m[1] + " reviews"],
    [/^별점 (\d)점$/, (m) => "Rated " + m[1] + " of 5"],
    [/^상품 (\d+)개$/, (m) => m[1] + " products"],
    [/^루틴 상품 (\d+)개$/, (m) => m[1] + " routine products"],
    [/^루틴 상품 (\d+)개를 장바구니에 담았어요 🛒$/, (m) => m[1] + " routine products added to cart 🛒"],
    [/^찜 (\d+)$/, (m) => "Wishlist " + m[1]],
    [/^주문 상품 (\d+)종$/, (m) => "Items in order: " + m[1]],
    [/^주문번호 (\S+) · (.+)님$/, (m) => "Order no. " + m[1] + " · " + m[2]],
    [/^결제 금액 \(모의, (.+)\)$/, (m) => "Amount paid (simulated, " + tr(m[1]) + ")"],
    [/^다른 상품 \((\d+)\/(\d+)\)$/, (m) => "Other pick (" + m[1] + "/" + m[2] + ")"],
    [/^(.+) 다른 상품으로 교체$/, (m) => "Swap " + tr(m[1]) + " for another product"],
    [/^(.+) 삭제$/, (m) => "Remove " + tr(m[1])],
    [/^(.+) 상세$/, (m) => tr(m[1]) + " details"],
    [/^(.+) 필터 해제$/, (m) => "Remove filter: " + tr(m[1])],
    [/^'(.+)' 검색 결과$/, (m) => "Search results for '" + m[1] + "'"],
    [/^(.+) 고민 모음$/, (m) => tr(m[1]) + " concerns collection"],
    [/^(.+) ✕$/, (m) => tr(m[1]) + " ✕"],
    [/^약 (\d+)분$/, (m) => "about " + m[1] + " min"],
    [/^(\d+)분 읽기$/, (m) => m[1] + " min read"],
    [/^(\p{Extended_Pictographic}️?) (.+)$/u, (m) => m[1] + " " + tr(m[2])],
    [/^(\S+) (.+) 진단도 해볼까요\?$/, (m) => m[1] + " Try the " + tr(m[2]).toLowerCase() + " diagnosis too?"],
    [/^권장 샴푸 (.+)$/, (m) => "Wash " + tr(m[1])],
    [/^✓ (.+)$/, (m) => "✓ " + tr(m[1])],
    [/^(.+) 피부에 잘 맞는 상품이에요\.$/, (m) => "A good match for " + tr(m[1]).toLowerCase() + " skin."],
    [/^(.+) 컬러에 어울려요\.$/, (m) => "Suits the " + tr(m[1]) + " palette."],
    [/^(.+) 두피에 추천해요\.$/, (m) => "Recommended for " + tr(m[1]).toLowerCase() + " scalp."],
    [/^내 고민\((.+)\)에 도움이 되는 성분이 들어 있어요\.$/, (m) => "Contains ingredients that help with my concern (" + tr(m[1]) + ")."],
    [/^#권장 샴푸 주기 (.+)$/, (m) => "#Suggested wash frequency: " + tr(m[1])],
    [/^#(.+)$/, (m) => "#" + tr(m[1])],
    [/^(.+) 결과 카드 미리보기$/, (m) => tr(m[1]) + " result card preview"],
    [/^(.+) 선택$/, (m) => "Choose " + tr(m[1])],
  ];

  /* ---------- 5. 번역 함수 ---------- */
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  /* 2단계 사전(js/i18n-*.js)은 먼저 읽어 두었다가 여기서 합쳐요. 이미 있는 말은 덮어쓰지 않아요. */
  (KB.I18N_EXTRA || []).forEach((d) => Object.keys(d).forEach((k) => { const nk = norm(k); if (!(nk in MAP)) MAP[nk] = d[k]; }));
  /* 사전으로만 만든 상품(PN 목록에 없는 새 상품)도 영어 이름으로 검색되게 해요. */
  KB.products.forEach((p) => { if (!KB.EN_NAME[p.id]) KB.EN_NAME[p.id] = MAP[norm(p.name)] || ""; });
  function tr(text) {
    if (!text || !/[가-힣]/.test(text)) return text;
    const lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0];
    const c = norm(text);
    const out = core(c);
    return lead + out + tail;
  }
  function core(c) {
    if (Object.prototype.hasOwnProperty.call(MAP, c)) return MAP[c];
    for (const p of PAT) { const m = c.match(p[0]); if (m) return p[1](m); }
    if (c.indexOf(" · ") > 0 && c.length < 90) {
      const parts = c.split(" · ");
      const t = parts.map((x) => core(norm(x)));
      if (t.some((x, i) => x !== parts[i]) && !t.some((x) => /[가-힣]/.test(x))) return t.join(" · ");
    }
    let r = c;
    if (c.length <= 40) TOKS.forEach((t) => { if (r.indexOf(t[0]) >= 0) r = r.split(t[0]).join(t[1]); });
    r = r.replace(/(\d[\d,]*)원/g, "₩$1");
    /* 아직 번역 안 된 한국어가 영어와 뒤섞이면 보기 나빠서, 한글이 남으면 원문 그대로 둬요. */
    return /[가-힣]/.test(r) ? c : r;
  }
  /* 언어별 번역기: en은 이 파일, ja·zh는 i18n-cjk.js가 KB.engines에 등록해요. */
  KB.LANGS = ["ko", "en", "ja", "zh"];
  KB.engines = { en: tr };
  KB.tr = (s) => { if (KB.lang === "ko") return s; const f = KB.engines[KB.lang]; return f ? f(s) : s; };

  /* ---------- 6. 화면에 적용 ---------- */
  KB.lang = KB.LANGS.indexOf(S.lang) >= 0 ? S.lang : "ko";
  const TXT = new WeakMap(), ATTR = new WeakMap();
  const ATTRS = ["aria-label", "placeholder", "alt", "title", "content"];

  function walk(root) {
    const en = KB.lang !== "ko";
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const list = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) list.push(n);
    list.forEach((n) => {
      const p = n.parentElement;
      if (!p || p.closest("[data-noi18n],script,style")) return;
      if (!TXT.has(n)) { if (!/[가-힣]/.test(n.nodeValue)) return; TXT.set(n, n.nodeValue); }
      const orig = TXT.get(n), val = en ? KB.tr(orig) : orig;
      if (n.nodeValue !== val) n.nodeValue = val;
    });
    root.querySelectorAll("[aria-label],[placeholder],[alt],[title]").forEach((el) => {
      if (el.closest("[data-noi18n]")) return;
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        let m = ATTR.get(el); if (!m) ATTR.set(el, (m = {}));
        if (!(a in m)) { const v = el.getAttribute(a); if (!/[가-힣]/.test(v)) return; m[a] = v; }
        const val = en ? KB.tr(m[a]) : m[a];
        if (el.getAttribute(a) !== val) el.setAttribute(a, val);
      });
    });
  }

  KB.trEn = tr; // 언어와 상관없이 영어로 바꾼 글자 (검색용)
  let used = KB.lang !== "ko";
  KB.i18nApply = () => {
    if (KB.lang !== "ko") used = true;
    if (used) walk(document.body);
    document.documentElement.lang = { ko: "ko", en: "en", ja: "ja", zh: "zh-CN" }[KB.lang];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (!meta.dataset.ko) meta.dataset.ko = meta.getAttribute("content");
      meta.setAttribute("content", KB.tr(meta.dataset.ko));
    }
    if (KB.lang !== "ko") document.title = document.title.split(" · ").map((x) => KB.tr(x)).join(" · ");
    const b = document.getElementById("langBtn");
    if (b) b.value = KB.lang; // 언어 선택 상자 (한국어·English·日本語·中文)
  };

  KB.setLang = (l) => {
    KB.lang = KB.LANGS.indexOf(l) >= 0 ? l : "ko";
    S.lang = KB.lang; KB.save();
  };
  KB._i18n = { EX, PN, BR, ING, CAT, SUB, TOK, norm }; // 번역 작업·점검용
})();
