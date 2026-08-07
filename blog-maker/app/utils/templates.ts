export interface BlogData {
  restaurantName: string;
  address: string;
  menuInfo: string;
  userMemo: string;
  tone: string;
  images: string[];
}

export const generateBlogPost = (data: BlogData): string => {
  const { restaurantName, address, menuInfo, userMemo, tone, images } = data;
  const region = address.split(" ").slice(0, 2).join(" ") || "우리동네";

  // 1. [다정한 이웃 소통체] 템플릿
  const templatesFriendly = {
    titles: [
      `<h1>[내돈내산] ${restaurantName}, 나만 알고 싶은 ${region} 숨은 맛집 찐 후기!</h1>`,
      `<h1>${region} 데이트 필수 코스! <b>${restaurantName}</b> 솔직후기 (웨이팅 꿀팁)</h1>`
    ],
    openings: [
      `안녕하세요! 요즘 날씨가 부쩍 변덕스러워서 그런지 맛있는 게 자꾸 당기는 거 있죠? 😆<br>오늘은 제가 최근에 다녀오고 완전 반해버린 곳을 소개해 드리려고 해요.<br>바로 <b>${restaurantName}</b>인데요! 가기 전부터 기대가 엄청 컸답니다.`,
      `이웃님들, 밥은 잘 챙겨 드시고 계신가요? 💖<br>저는 며칠 전부터 계속 아른거리던 맛집이 있어서 드디어 다녀왔어요!<br>이번에 다녀온 <b>${restaurantName}</b>, 진짜 역대급이라 서둘러 리뷰 가져왔어요.`
    ],
    atmospheres: [
      `<h2>매장 분위기 및 첫인상</h2>문을 열고 들어가자마자 느껴지는 아늑한 감성에 기분이 확 좋아졌어요! ✨<br>평일 애매한 시간에 갔는데도 사람이 꽤 많더라고요.<br>인테리어도 깔끔해서 데이트 장소로도 딱 좋을 것 같았어요.<br><br>[📸 사진 첨부: 따뜻한 조명과 깔끔한 매장 내부 사진]`,
      `<h2>매장 분위기 및 첫인상</h2>외관부터 '여긴 찐이다' 싶은 포스가 팍팍 느껴지지 않나요? 👀<br>다행히 웨이팅 없이 바로 들어갔는데, 피크타임엔 줄 서서 먹는다고 하더라고요.<br>직원분들도 너무 친절하게 맞아주셔서 첫인상부터 대만족이었어요!<br><br>[📸 사진 첨부: 식당 외관 및 정갈한 테이블 세팅 사진]`
    ],
    tastings: [
      `<h2>본격적인 시식 후기</h2>드디어 기다리던 <b>${menuInfo}</b> 등장! 비주얼부터 진짜 미쳤어요... 😍<br>한 입 먹자마자 <b>"${userMemo}"</b>라는 말이 절로 나오더라고요!<br>재료가 신선한 게 입안 가득 느껴지고, 식감까지 완벽해서 젓가락을 멈출 수가 없었답니다.<br><br>[📸 사진 첨부: 윤기가 좔좔 흐르는 ${menuInfo} 근접샷]`,
      `<h2>본격적인 시식 후기</h2>테이블에 놓이자마자 맛있는 냄새가 코를 확 찌르는데 현기증 날 뻔했어요. 🤤<br>가장 기대했던 <b>${menuInfo}</b>을(를) 맛봤는데, 와... 진짜 감동 그 자체!<br>먹는 내내 <b>"${userMemo}"</b>라고 계속 감탄했어요. 양도 푸짐해서 배터지게 먹었답니다.<br><br>[📸 사진 첨부: 푸짐한 양이 돋보이는 ${menuInfo} 전체 샷]`
    ],
    conclusions: [
      `<h2>총평 및 방문 팁</h2>오랜만에 정말 돈이 아깝지 않은 든든한 한 끼를 먹고 왔어요! 👏<br>근처 가실 일 있다면 <b>${restaurantName}</b> 꼭 한번 들러보시길 강력 추천해요.<br>주말엔 웨이팅이 있을 수 있으니 조금 일찍 가시는 걸 꿀팁으로 남겨둘게요!`,
      `<h2>총평 및 방문 팁</h2>맛, 분위기, 친절함 삼박자를 모두 갖춘 곳이라 제 맘속 단골집으로 찜했어요. 💖<br><b>${restaurantName}</b> 가실 분들은 꼭 대표 메뉴 드셔보세요, 후회 안 하실 거예요!<br>주차장도 잘 되어 있어서 자차로 가기에도 편하다는 점 참고해 주세요!`
    ]
  };

  // 2. [호들갑 떠는 MZ 스타일] 템플릿
  const templatesMz = {
    titles: [
      `<h1>${region} 폼 미쳤다;; <b>${restaurantName}</b> 안 가면 손해인 찐맛집 폼 미친 후기🔥</h1>`,
      `<h1>드디어 웨이팅 뚫고 다녀옴! <b>${restaurantName}</b> ${menuInfo} 존맛탱 린정합니노👍</h1>`
    ],
    openings: [
      `다들 주목!! 📢 오늘 진짜 폼 미친 맛집 하나 들고 왔음ㅋㅋㅋ<br>SNS에서 난리 나서 맨날 가봐야지 벼르다가 드디어 <b>${restaurantName}</b> 다녀왔잖아!<br>웨이팅 극혐러인 내가 줄 서서 먹고 온 썰 푼다 집중해 ദ്ദി(⩌ᴗ⩌ )`,
      `아니 요즘 ${region} 왤케 핫함? 🔥 그중에서도 제일 핫한 <b>${restaurantName}</b> 나도 드디어 도장 깼음!!<br>진짜 먹기 전부터 심장 뛰어서 죽는 줄 알았잖아... 서론 길면 현기증 나니까 바로 드가자~`
    ],
    atmospheres: [
      `<h2>매장 분위기 및 첫인상</h2>입구부터 완전 인스타 갬성 그 잡채 📸✨<br>조명 온도 습도.. 걍 완벽함. 여기서 사진 찍으면 무조건 인생샷 건짐 ㄹㅇ.<br>직원분들도 텐션 짱 높고 짱 친절해서 들어가자마자 기분 완전 좋아짐!<br><br>[📸 사진 첨부: 힙한 갬성 터지는 매장 입구/거울 셀카존]`,
      `<h2>매장 분위기 및 첫인상</h2>솔직히 밖에서 봤을 땐 걍 노포 느낌인가? 했는데 안으로 들어오니까 힙 그 자체;; 🕶️<br>자리마다 키오스크 있어서 주문 개편하고 혼밥하기도 눈치 안 보여서 폼 미쳤음.<br><br>[📸 사진 첨부: 분위기 오지는 테이블 세팅 샷]`
    ],
    tastings: [
      `<h2>본격적인 시식 후기</h2>미친 비주얼 도라방스 <b>${menuInfo}</b> 실물 영접했음 ㅠㅠㅠ 찢었다 진짜.<br>딱 한 입 먹자마자 <b>"${userMemo}"</b> 이 생각 빡! 들면서 걍 뇌 정지 옴 🤯<br>이거 만든 사장님 맛잘알 학위 수여 시급함;; 입에서 아주 그냥 파티가 열려버림.<br><br>[📸 사진 첨부: 극강의 비주얼 자랑하는 ${menuInfo} 근접샷]`,
      `<h2>본격적인 시식 후기</h2>냄새부터 이미 게임 끝났음. 침샘 고장 난 줄 알았잖아 🤤<br><b>${menuInfo}</b> 먹었는데 와... <b>"${userMemo}"</b> 걍 이 말밖에 안 나옴 ㅋㅋㅋ<br>양도 개많아서 혜자 그 자체임. 다이어트는 낼부터 무조건 ㅇㅇ<br><br>[📸 사진 첨부: 보기만 해도 군침 도는 ${menuInfo} 먹방 샷]`
    ],
    conclusions: [
      `<h2>총평 및 방문 팁</h2>결론: 여기 안 가본 사람 없게 해주세요 제발 🙏<br><b>${restaurantName}</b> 안 가면 니네만 손해임 진짜 ㅋㅋㅋ<br>나 무조건 담주에 또 갈 거니까 내 자리 하나는 남겨놔라... 별점 5점 만점에 10점 줌 ⭐️⭐️⭐️⭐️⭐️`,
      `<h2>총평 및 방문 팁</h2>진짜 간만에 돈 안 아까운 미친 식당 찾아서 기분 개좋음 ദ്ദി ᵔ∇ᵔ )<br>친구들이랑 가기도 좋고 데이트로 가면 센스쟁이 소리 100번 들음.<br>주말엔 웨이팅 에바니까 평일 오픈런 추천함!!`
    ]
  };

  // 3. [차분하고 전문적인 미식가 스타일] 템플릿
  const templatesPro = {
    titles: [
      `<h1>${region} 미식가를 위한 공간, <b>${restaurantName}</b>의 ${menuInfo} 정밀 리뷰</h1>`,
      `<h1>기본기가 탄탄한 요리. <b>${restaurantName}</b> 내돈내산 방문기</h1>`
    ],
    openings: [
      `안녕하세요. 음식의 본질을 탐구하는 미식 리뷰입니다. ✒️<br>오늘은 ${region}에 위치한 <b>${restaurantName}</b>을 다녀왔습니다.<br>요리에 대한 진정성이 느껴진다는 평이 자자하여, 큰 기대를 안고 방문해보았습니다.`,
      `좋은 식재료는 거짓말을 하지 않죠. 🌿<br>이번에 소개해 드릴 곳은 재료 본연의 맛을 훌륭하게 살려내는 <b>${restaurantName}</b>입니다.<br>수많은 식당 중에서도 뚜렷한 철학이 돋보였던 이곳의 이야기를 차분히 나누어보려 합니다.`
    ],
    atmospheres: [
      `<h2>매장 분위기 및 첫인상</h2>정돈된 인테리어와 차분한 공기가 식사의 격을 한층 높여주는 공간입니다. 🥢<br>번잡하지 않은 동선과 식기에까지 신경 쓴 디테일이 인상적이었습니다.<br>조용히 대화를 나누며 음식의 맛에 집중하기에 최적의 환경이더군요.<br><br>[📸 사진 첨부: 정갈하고 차분한 느낌의 식당 내부 전경]`,
      `<h2>매장 분위기 및 첫인상</h2>문을 열고 들어서는 순간부터 셰프의 프로페셔널한 에너지가 고스란히 전달됩니다. 👨‍🍳<br>오픈형 주방을 통해 보여지는 위생 상태와 조리 과정은 신뢰감을 주기에 충분했습니다.<br>서비스 역시 과하지 않고 정중하여 첫인상부터 만족스러웠습니다.<br><br>[📸 사진 첨부: 청결한 오픈 주방 및 깔끔한 기물 세팅]`
    ],
    tastings: [
      `<h2>본격적인 시식 후기</h2>이곳의 시그니처인 <b>${menuInfo}</b>을 주문했습니다.<br>한 입 맛을 보니 <b>"${userMemo}"</b>라는 평가가 정확히 부합하는 훌륭한 밸런스였습니다. 🍷<br>과한 조미료 없이 식재료가 가진 텍스처와 향미를 극한으로 끌어올린 점이 돋보였습니다.<br><br>[📸 사진 첨부: 정밀하게 담아낸 ${menuInfo}의 디테일 컷]`,
      `<h2>본격적인 시식 후기</h2>온도감과 플레이팅, 모든 것이 완벽하게 계산된 <b>${menuInfo}</b>이 서브되었습니다. 🍽️<br>가장 놀라웠던 것은 <b>"${userMemo}"</b>라는 점입니다. 미각을 섬세하게 자극하더군요.<br>오랜만에 혀끝이 즐거운, 수준 높은 요리를 경험했습니다.<br><br>[📸 사진 첨부: 식재료의 선명함이 보이는 ${menuInfo} 사진]`
    ],
    conclusions: [
      `<h2>총평 및 방문 팁</h2>음식에 대한 타협 없는 고집이 느껴지는 <b>${restaurantName}</b>, 훌륭한 미식 경험이었습니다. 📝<br>자극적인 맛에 지치신 분들, 혹은 귀한 분을 모시는 자리에 주저 없이 추천합니다.<br>예약제로 운영되는 경우가 많으니 방문 전 미리 일정을 확인하시길 바랍니다.`,
      `<h2>총평 및 방문 팁</h2>기본기가 얼마나 중요한지를 다시금 깨닫게 해준 식당입니다. 💯<br><b>${restaurantName}</b>에서의 식사는 단순한 한 끼를 넘어선 훌륭한 작품을 감상한 기분이었습니다.<br>조만간 계절 메뉴가 바뀔 때쯤 다시 한번 발걸음을 할 예정입니다.`
    ]
  };

  // 선택된 톤에 따라 템플릿 매핑
  let selectedTemplates;
  if (tone === 'mz') selectedTemplates = templatesMz;
  else if (tone === 'pro') selectedTemplates = templatesPro;
  else selectedTemplates = templatesFriendly; // 기본값

  const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  // 먼저 기본 HTML을 조합합니다.
  let rawHtml = `
    ${getRandom(selectedTemplates.titles)}
    <p>${getRandom(selectedTemplates.openings)}</p>
    <br>
    <p>📍 <b>위치:</b> ${address} <br>
    🍽️ <b>대표 메뉴:</b> ${menuInfo} </p>
    <br>
    ${getRandom(selectedTemplates.atmospheres)}
    <br>
    ${getRandom(selectedTemplates.tastings)}
    <br>
    ${getRandom(selectedTemplates.conclusions)}
    <br><br>
    <p>#${restaurantName.replace(/\s/g, "")} #${region.replace(/\s/g, "")}맛집 #${region.replace(/\s/g, "")}데이트 #내돈내산맛집 #솔직후기 #맛집추천</p>
  `;

  // 🔴 신규 추가: [📸 사진 첨부: ...] 텍스트를 실제 <img> 태그로 쏙쏙 치환하는 로직!
  let imageIndex = 0;
  rawHtml = rawHtml.replace(/\[📸 사진 첨부:.*?\]/g, (match) => {
    if (images && images[imageIndex]) {
      const imgTag = `<br><img src="${images[imageIndex]}" style="max-width:100%; border-radius:8px; margin: 10px 0;" alt="블로그 사진" /><br>`;
      imageIndex++;
      return imgTag;
    }
    return match; // 업로드된 이미지가 부족하면 원래 텍스트 가이드를 얌전히 그대로 둡니다.
  });

  return rawHtml;
};