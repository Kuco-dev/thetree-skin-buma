# thetree-skin-buma (`buma` 변형)

> 본 스킨은 [thetree-skin-buma](https://github.com/wjdgustn/thetree-skin-buma) 의 파생물(fork) 입니다.
> 원본은 **GPL-3.0-or-later** 라이선스로 공개되어 있으며, 본 파생본 또한 **동일한 GPL-3.0-or-later** 로 배포됩니다.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

## 개요

[thetree](https://github.com/wjdgustn/thetree) 위키 엔진용 Buma 스킨의 커스터마이즈 버전입니다.
[Bulma](https://bulma.io) CSS 프레임워크 기반이며, 원본 스킨에 다음을 추가하였습니다.

- **상단 네비게이션 `랭킹` 바로가기 추가**: `최근 변경` 왼쪽에 외부 사이트 `https://rank.kemonofantasy.world` 로 이동하는 메뉴 항목 추가 (`target="_blank"`, `rel="noopener noreferrer"`, 아이콘 `faTrophy`).

## 원본(Upstream) 출처

| 항목 | 값 |
|---|---|
| 최초 원작자 | **LiteHell** — Copyright (C) 2017 LiteHell, and contributors |
| 최초 원본 저장소 | <https://github.com/litehell/theseed-skin-buma> (theseed 엔진용) |
| thetree 포팅 저자 | **wjdgustn** — <https://github.com/wjdgustn> |
| 포크 원본 저장소 | <https://github.com/wjdgustn/thetree-skin-buma> (thetree 엔진용 포팅) |
| 사용 엔진 | [the tree](https://github.com/wjdgustn/thetree) |

수정되지 않은 원본 소스 코드는 `thetree-skin-buma/` 디렉터리 또는 위 포크 원본 저장소에서 확인할 수 있습니다.

## 빌드

[pnpm](https://pnpm.io/)이 필요합니다.

```bash
pnpm i
pnpm build
```

빌드 후 개발 의존성을 제거하려면:

```bash
pnpm i --production
```

## 라이선스

본 스킨은 **GNU General Public License v3.0 또는 그 이후 버전(GPL-3.0-or-later)** 으로 배포됩니다.

- SPDX 식별자: `GPL-3.0-or-later`
- 라이선스 전문: 저장소의 [`COPYING`](./COPYING) 파일
- GNU 공식 원문: <https://www.gnu.org/licenses/gpl-3.0.html>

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

### FontAwesome

[Read this](https://fontawesome.com/license/free)

## 수정 사항 (Modifications, GPL-3.0 §5(b))

원본 `wjdgustn/thetree-skin-buma` 대비 본 스킨에서 변경된 항목입니다.

| 일자 | 파일 | 유형 | 요약 |
|---|---|---|---|
| 2026-05-18 | `components/navbar/index.vue` | 수정 | `faTrophy` import 추가, 상단 네비게이션에 "랭킹" 외부 링크 항목 추가 |
| 2026-05-18 | `server/server.cjs` | 수정 | `faTrophy` 아이콘 정의 추가, 랭킹 링크 SSR 렌더링 코드 추가 |
| 2026-05-18 | `README.md` | 수정 | GPL-3.0 준수를 위한 원작자 출처, 라이선스 고지, 수정 사항 표 추가 |

그 외 파일(`metadata.json`, `layout.vue`, `package.json`, `COPYING`, `components/`, `scss/`, `src/`, `test/`, `client/`, `server/assets/` 등)은 **원본과 동일**합니다.

상세 변경 내역은 [`MODIFICATIONS_REPORT.md`](../MODIFICATIONS_REPORT.md) 를 참조하세요.

## 수정자 정보

| 항목 | 값 |
|---|---|
| 수정자 | **KucoSang** |
| 연락처 | <kucosang@gmail.com> |
| 최근 갱신일 | 2026-05-18 |

---

> 본 문서는 GPL-3.0 §5 에 따라 수정 사실과 일자를 명시하기 위해 작성되었습니다.
