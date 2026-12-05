# resume

용시훈의 React · TypeScript 기반 단일 페이지 이력서.

## 실행과 검증

Node.js 22.12 이상과 Yarn Classic 1.22.22 사용.

```sh
corepack enable
yarn install --frozen-lockfile
yarn dev
```

개발 서버의 `/resume/` 경로에서 확인.

```sh
yarn typecheck
yarn lint
yarn format:check
yarn build
yarn preview
```

빌드 결과는 `dist/`에 생성. 미리보기 경로는 `/resume/`.

## 배포

목표 주소는 [GitHub Pages](https://yongsihun.github.io/resume/). 이 주소를 사용하려면 배포 대상 저장소 이름은 `YongSiHun/resume`. 현재 작업 저장소의 원격 이름은 `YongSiHun/2mukee-resume`이므로 배포 전에 대상 저장소 확인 필요.

대상 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions** 선택. `main`에 푸시하면 린트, 포맷, 타입 검사 및 빌드를 거쳐 Pages에 배포. Actions 화면에서 수동 실행도 가능.

## 콘텐츠 수정

| 파일                         | 내용                                                |
| ---------------------------- | --------------------------------------------------- |
| `src/data/profile.ts`        | 이름, 영문명, 직무, 소개, 외부 링크                 |
| `src/data/career.ts`         | 경력 목록. 회사, 직무, 기간, 담당 업무와 성과 배열  |
| `src/data/case_studies.ts`   | 사례 제목, 요약, 키워드와 원문 주소                 |
| `src/data/side_projects.ts`  | 프로젝트명, 분류, 설명, 기술 스택, 로고와 원문 주소 |
| `src/data/tech_stack.ts`     | 분야별 기술 목록                                    |
| `src/data/certifications.ts` | 자격증 목록                                         |

프로젝트 로고는 `public/projects/`에 저장하고 데이터의 `logo`에 파일명 입력. 경력 목록이 비어 있으면 섹션 제목만 표시.

소개·기술·자격증은 [GitHub 프로필 README](https://github.com/YongSiHun/YongSiHun) 기준. 사례와 프로젝트는 각 카드에 연결된 [기술 블로그](https://2mukee.tistory.com) 원문 기준. 용플래너의 기술 스택은 프로젝트 README 기준.

## PDF 출력

목차의 **PDF 출력** 또는 브라우저 인쇄 메뉴에서 A4와 PDF 저장 선택. 인쇄 레이아웃은 헤더와 목차를 숨기고 밝은 문서 색상과 인쇄용 여백 적용.
