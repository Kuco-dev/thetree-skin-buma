# theseed-skin-buma (`buma` branch)

> 본 브랜치는 [thetree-skin-buma](https://github.com/wjdgustn/thetree-skin-buma) 의 파생물(fork) 입니다.
> 원본은 **GPL-3.0-or-later** 라이선스로 공개되어 있으며, 본 파생본 또한 **동일한 GPL-3.0-or-later** 로 배포됩니다.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

## 개요

`the tree` 위키 엔진용 buma 스킨의 커스터마이즈 버전입니다. 원본 스킨에 다음을 추가/변경하였습니다.

- **404(notfound) 페이지 워터마크**: 존재하지 않는 문서에 진입했을 때 `.wiki-article` 영역에 워터마크 이미지를 자동 표시. `/notfound1.png` 또는 `/notfound2.png` 중에서 매번 랜덤 선택.
- **`name-gradient.css` 추가**: 닉네임/로고 텍스트 등에 그라디언트 흐름 애니메이션을 적용하기 위한 CSS 파일 추가 및 `layout.vue`에서 import.
- **점프 버튼 색상 변경**: `jumpButtons.vue`의 점프 버튼 배경색을 기본 teal 계열(`#00d1b2`)에서 보라 계열(`#956ab6`)로 변경.
- **상단 네비게이션 `랭킹` 바로가기 추가**: `최근 변경` 왼쪽에 외부 사이트 `https://rank.kemonofantasy.world` 로 이동하는 메뉴 항목 추가(`target="_blank"`, `rel="noopener noreferrer"`). 아이콘은 FontAwesome `faTrophy` 사용.
- **`metadata.json` 추가**: 스킨 메타데이터 파일 추가.

## 원본(Upstream) 출처

| 항목 | 값 |
|---|---|
| 최초 원작자 | **LiteHell** — Copyright (C) 2017 LiteHell, and contributors (<https://github.com/LiteHell/theseed-skin-buma>) |
| Vue.js 포팅 | **gdl-888** — <https://github.com/gdl-888> |
| thetree 포팅 저자 | **wjdgustn** — <https://github.com/wjdgustn> |
| Fork 원본 저장소 | <https://github.com/wjdgustn/thetree-skin-buma> |
| 최초 원본 저장소 | <https://github.com/LiteHell/theseed-skin-buma> |
| 사용 엔진 | [the tree](https://github.com/wjdgustn/thetree) |

수정되지 않은 원본 코드는 위 Fork 원본 저장소 또는 최초 원본 저장소에서 그대로 받을 수 있습니다.

## Build

You need [pnpm](https://pnpm.io/) to build this skin.
```bash
pnpm i
pnpm build
```

After building, you should remove all the dev dependencies by this command
```bash
pnpm i --production
```

## Formatting

This project uses [prettier](https://prettier.io) for formatting. It is convenient to use Visual Studio Code with [Prettier extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## 라이선스

본 브랜치는 **GNU General Public License v3.0 또는 그 이후 버전(GPL-3.0-or-later)** 으로 배포됩니다.

- SPDX 식별자: `GPL-3.0-or-later`
- 라이선스 전문: 저장소의 [`COPYING`](./COPYING) 파일 (원본 라이선스 파일을 그대로 보존)
- GNU 공식 원문: <https://www.gnu.org/licenses/gpl-3.0.html>

### FontAwesome
[Read this](https://fontawesome.com/license/free)

```text
This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.
```

## Copyright

Copyright (C) 2017 LiteHell, and contributors

## 수정 사항 (Modifications, GPL-3.0 §5(b))

원본 `wjdgustn/thetree-skin-buma` 대비 본 브랜치에서 변경된 항목입니다.

| 일자 | 파일 | 유형 | 요약 |
|---|---|---|---|
| 2026-05-19 | `README.md` | 수정 | 원작자 출처 / GPL-3.0 고지 / 수정 사항 표 / 수정자 정보 추가 |
| 2026-05-19 | `layout.vue` | 수정 | `@import './css/name-gradient.css';` CSS import 추가 |
| 2026-05-19 | `css/name-gradient.css` | 추가 | 닉네임/로고 텍스트 그라디언트 애니메이션용 CSS 파일 추가 |
| 2026-05-19 | `components/wikiHero/body.vue` | 추가 | `updateJeorigaImage` 메서드 추가 — notfound 페이지 워터마크 기능. `/notfound1.png` / `/notfound2.png` 중 랜덤 선택. `onMounted` / `watch` 훅으로 viewName 변경 감지. |
| 2026-05-19 | `components/jumpButtons.vue` | 수정 | 점프 버튼 배경색 변경 (`#00d1b2` → `#956ab6`, border `#00c0a3` → `#6b4c83`, hover `#00917b` → `#6b4c83`) |
| 2026-05-19 | `metadata.json` | 추가 | 스킨 메타데이터 파일 추가 |
| 2026-05-19 | `components/navbar/index.vue` | 수정 | 상단 네비게이션에 `랭킹` 바로가기 추가 (외부 링크 `https://rank.kemonofantasy.world`, `target="_blank" rel="noopener noreferrer"`, 아이콘 `faTrophy`) |

그 외 파일(`components/`, `scss/`, `src/`, `test/`, `COPYING`, `CONTRIBUTING.md`, `package.json`, `.prettierrc`, `.jshintrc`, `.jshintignore`, `.gitignore`, `postcss.config.js`, `vitest.config.js`, `pnpm-lock.yaml`, `client/`, `server/`, `img/`)은 **원본과 동일** 합니다.

## 수정자 정보

| 항목 | 값 |
|---|---|
| 수정자 | **KucoSang** |
| 연락처 | <kucosang@gmail.com> |
| 최근 갱신일 | 2026-05-19 |

## 원본과의 관계

- 본 스킨은 `wjdgustn/thetree-skin-buma` 를 fork하여 수정한 파생물입니다. 최초 원작자는 `LiteHell` 입니다.
- 변경 사실/일자는 위 §"수정 사항" 표에 명시됩니다.
- upstream 의 변경 사항을 가져올 때는 원본 저장소와 비교하여 merge 합니다.

## 기여 / 이슈

[버그를 발견하셨거나 직접 스킨을 수정하고 싶으신가요? 질문이나 요구사항이 있으신가요?](./CONTRIBUTING.md)

PR 환영합니다. 라이선스 위반 의심 사항이나 GPL 관련 문의는 위 연락처로 알려 주십시오.

## Acknowledgements

- **LiteHell** — theseed-skin-buma 의 최초 원작자 (Copyright (C) 2017 LiteHell). <https://github.com/LiteHell/theseed-skin-buma>
- **gdl-888** — Vue.js 포팅 기여자.
- **wjdgustn** — `thetree-skin-buma` (thetree 엔진 포팅) 및 `the tree` 엔진의 저자. <https://github.com/wjdgustn/thetree-skin-buma>

---

> This branch is a fork of [thetree-skin-buma](https://github.com/wjdgustn/thetree-skin-buma)
> by **wjdgustn** (originally by **LiteHell**), distributed under **GPL-3.0-or-later**. Modifications and modification dates
> are summarized in the *Modifications* section above, in accordance with GPL-3.0 §5(a)(b)(c).
> Full license text: [`COPYING`](./COPYING) / <https://www.gnu.org/licenses/gpl-3.0.html>.
