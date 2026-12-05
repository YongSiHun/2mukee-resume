export const projects = [
  {
    name: "이게뭐약",
    endYear: 2026,
    url: "https://github.com/KNUT-Capstone-Design-team-1",
    summary: "AI 기반 알약 검색 애플리케이션",
    role: "팀장 / PM / DevOps / Backend",
    contributions: [
      "Docker 기반 서버 컨테이너화",
      "GitHub Actions 기반 CI/CD 구축",
      "Google Cloud Platform·Cloudflare 서버리스 아키텍처 설계",
      "Cloudflare R2 스토리지 연동",
      "서비스 전체 리팩토링",
    ],
    repositories: [
      {
        label: "application",
        url: "https://github.com/KNUT-Capstone-Design-team-1/wip-application-v2",
      },
      {
        label: "serverless",
        url: "https://github.com/KNUT-Capstone-Design-team-1/wip-serverless",
      },
      {
        label: "resource-deployer",
        url: "https://github.com/KNUT-Capstone-Design-team-1/wip-resource-deployer",
      },
      {
        label: "infra",
        url: "https://github.com/KNUT-Capstone-Design-team-1/wip-infra",
      },
      {
        label: "client",
        url: "https://github.com/KNUT-Capstone-Design-team-1/wip-client",
      },
    ],
    architecture:
      "https://github.com/KNUT-Capstone-Design-team-1/wip-document/blob/main/diagram/시스템_아키텍처.md",
  },
  {
    name: "모해묵지",
    endYear: 2021,
    url: "https://github.com/KNUT-Mohaemookji",
    summary: "자취생 요리 추천 웹 서비스",
    role: "팀장 / Backend (Express)",
    contributions: ["Jenkins 기반 CI/CD 구축"],
    repositories: [
      {
        label: "backend",
        url: "https://github.com/KNUT-Mohaemookji/mohaemookji-backend",
      },
    ],
  },
  {
    name: "헤르메스",
    endYear: 2020,
    url: "https://github.com/HermesProj-KNUT",
    summary: "청각 장애인을 위한 실시간 통역 서비스",
    role: "팀장 / React Native / Embedded (Python)",
    contributions: [
      "Firebase 기반 채팅 서버 구축",
      "Google Speech-to-Text 연동",
    ],
    repositories: [
      {
        label: "Hub",
        url: "https://github.com/HermesProj-KNUT/Hermes_Hub",
      },
      {
        label: "App",
        url: "https://github.com/HermesProj-KNUT/Hermes_App",
      },
    ],
  },
];
