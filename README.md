# resume

용시훈의 개인 이력서 · [사이트 보기](https://yongsihun.github.io/2mukee-resume/)

## 로컬 실행

Node.js 22.12 이상, Yarn Classic 1.22.22 사용.

```sh
corepack enable
yarn install --frozen-lockfile
yarn dev
```

## 빌드 및 배포

`yarn build`로 빌드한 뒤 `yarn preview`로 결과 확인. 개발·미리보기 경로는 `/2mukee-resume/`.

저장소 **Settings → Pages → Source**에서 **GitHub Actions** 선택. `main`에 푸시하면 검사와 빌드 후 자동 배포.

## 콘텐츠 수정

[섹션별 데이터](src/data/)에서 해당 파일 수정. 경력은 [career.ts](src/data/career.ts)에 추가하고 프로젝트 로고는 [public/projects/](public/projects/)에 저장.
