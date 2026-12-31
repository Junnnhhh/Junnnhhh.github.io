---
title: "find 명령어"
date: 2026-12-31T12:00:00+09:00
draft: false
tags: [Linux, find]
---

## find 명령어
> 특정 경로를 기준으로 하위 디렉토리를 탐색하면서 조건에 맞는 파일이나 디렉토리를 찾는 명령어

### 기본 문법
```Bash
find [탐색 경로] [검색 조건] [수행 작업]

#ex)
find /data -type f -name "*.log*" -print
```
- `/data` : 탐색을 시작할 경로
- `-type f` : 일반 파일만 검색
- `-name "*.log*"` : 파일명 패턴
- `-printf` : 검색 결과 출력