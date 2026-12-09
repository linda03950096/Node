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
    // Figma '산디종 › 🎨 Design style › 웹' 화면을 순서대로 잘라 넣은 이미지
    "figma-01.png",  // 로고
    "figma-02.png",  // Background — Smart Cars, Busy Owners
    "figma-03.png",  // Problem — The Chores Nobody Automated
    "figma-04.png",  // Opportunity — Say When. Node Moves
    "figma-05.png",  // Node 제안
    "figma-06.png",  // Node 로봇
    "figma-07.png",  // 시나리오 1~4단계
    "figma-08.png",  // 비즈니스 포지셔닝
    "figma-09.png",  // 앱 홈 화면
    "figma-10.png",  // Schedule → Set Time → Locate → Charge Points → Route
    "figma-11.png",  // 프로필 · 이용 기록
  ],

  // ☰ 맨 아래에 붙는 인터랙티브 프로토타입 (직접 눌러볼 수 있음). 빼려면 "" 로
  prototype: "home.html",
};
