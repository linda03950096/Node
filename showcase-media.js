// =====================================================
//  쇼케이스 미디어 목록 — 이 파일만 고치면 됩니다
//  파일은 media 폴더에 넣고, 아래에 보여줄 순서대로 적어주세요.
// =====================================================
window.SHOWCASE = {
  // ▶ 왼쪽 탭: 소리와 함께 반복 재생될 메인 영상.
  //   media 폴더에 아래 이름 중 하나로 넣으면 자동으로 찾아서 재생해요. (없으면 로고만 보임)
  playVideo: ["main-video.mp4", "메인 비디오.mp4", "메인비디오.mp4", "main-video.webm", "main-video.mov"],

  // ☰ 오른쪽 탭: 위에서부터 이 순서대로 쭉 이어서 보여줌
  //   - "파일이름.png" / "파일이름.mp4" → 이미지·영상 한 장
  //   - { ... } → 글(영어+한글)이 들어간 설명 장면. 글자만 고치면 바로 반영돼요.
  //       layout: "split"(왼쪽 글 + 오른쪽 그림) / "center"(가운데 로고+글) / "wide"(위 글 + 아래 넓은 그림) / "steps"(단계별)
  list: [
    "01.png",
    "02.png",
    "05.png",

    {
      layout: "split",
      label: "Background",
      title: "Parking Robots,<br>Ready for More",
      en: "We bring a new business model to Hyundai WIA’s autonomous parking robot technology, proposing how it can be put to real use and brought to market.",
      ko: "‘현대위아’의 자율주행 주차로봇 기술에 새로운 비즈니스 모델을 접목하여, 실질적 활용 가능성과 상용화 방향성을 제안하고자 합니다.",
      image: "story-lift.png",
      bg: "#1d1d1d",
      fill: true,
    },
    {
      layout: "split",
      label: "Solution",
      title: "Parking Robot<br>+ Mobility Service",
      en: "Hyundai WIA’s autonomous parking robot already knows how to move a car on its own. We pair it with a mobility service.",
      ko: "‘현대위아’의 자율주행 주차로봇은 이미 스스로 차를 옮길 줄 압니다. 여기에 모빌리티 서비스를 더합니다.",
      image: "story-robot.png",
      caption: { en: "Hyundai WIA autonomous parking robot", ko: "‘현대위아’의 자율주행 주차로봇" },
      plus: { en: "Mobility Service", ko: "모빌리티 서비스" },
    },
    {
      layout: "center",
      label: "Solution",
      logo: "assets/showcase/logo.svg",
      en: "Node is a mobility service that takes the robot beyond parking and turns it into a vehicle concierge platform.",
      ko: "주차에 한정되었던 활용 범위를 차량 컨시어지 플랫폼으로 확장한 모빌리티 서비스 Node를 제안합니다.",
    },
    {
      layout: "split",
      label: "Solution",
      title: "From Your Door<br>to the Service Center",
      en: "Node carries the car between its owner and the Node Service Center, so care happens without anyone having to drive.",
      ko: "Node가 고객과 Node 서비스 센터 사이에서 차량을 옮겨, 누구도 운전하지 않아도 차량 관리가 이루어집니다.",
      image: "story-route.png",
      flip: true,
    },

    "04.png",

    {
      layout: "steps",
      label: "Scenario",
      title: "How Node Picks Up a Car",
      steps: [
        { image: "story-step1.png", en: "Node arrives at the customer’s car.", ko: "Node가 고객의 차량의 위치까지 도착." },
        { image: "story-step2.png", en: "The autonomous parking robot moves the parked car out.", ko: "자율주행 주차 로봇을 통해 주차된 차량을 이동." },
        { image: "story-step3.png", en: "The car is aligned so Node can lift it.", ko: "Node가 차를 들어올릴 수 있도록 차량을 정렬." },
        { image: "story-step4.png", en: "With the car loaded, Node heads to its destination.", ko: "고객의 차량을 실은 후 목적지로 출발." },
      ],
    },
    {
      layout: "wide",
      label: "Business",
      title: "Care and Movement, in One Service",
      en: "Today’s services cover either vehicle care, like Samsung Fire’s Car Care and Cardoc, or vehicle movement, like Hyundai·Kia delivery and T map’s designated drivers. Node supports both.",
      ko: "기존 서비스는 삼성화재 카케어·카닥처럼 차량 관리, 또는 현대·기아 딜리버리·티맵 대리처럼 차량 이동 중 한쪽에 머물러 있습니다. Node는 두 가지를 함께 지원합니다.",
      image: "story-business.png",
    },

    "03.png",
  ],

  // ☰ 맨 아래에 붙는 인터랙티브 프로토타입 (직접 눌러볼 수 있음). 빼려면 "" 로
  prototype: "home.html",
};
