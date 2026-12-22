---
title: "logrotate 사용법"
date: 2026-12-21T11:00:00+09:00
draft: false
tags: [Shell, sh, Linux, Rolling, logrotate, logging]
---

#### logrotate 설정하는 법에 대해서 알아보자.

`logrotate`
→ 로그 파일을 일정 주기 또는 용량 기준으로 백업, 압축, 삭제하여 디스크 사용량을 관리하는 Linux 유틸리티

#### 설정 파일 생성
```Bash
vi /etc/logrotate.d/파일명
```

#### 기본적인 설정 구조
```Text
대상_로그_경로 {
    옵션1
    옵션2
    옵션3
}
```

#### 주요 옵션 정리

회전 주기 및 용량
- `hourly` : 시간 단위 회전
- `daily` : 일 단위 회전
- `weekly` : 주 단위 회전
- `monthly` : 월 단위 회전
- `yearly` : 연 단위 회전
- `size 100M` : 100MB 초과 시 회전
- `minsize 100M` : 지정 주기가 도래하고 100MB를 초과한 경우 회전
- `maxsize 100M` : 지정 주기가 도래하거나 100MB를 초과한 경우 회전

보관 및 삭제
- `rotate 30` : 회전된 로그 최대 30개 보관
- `rotate 0` : 회전된 로그를 보관하지 않음
- `maxage 30` : 회전 시 30일을 초과한 백업 로그 삭제
- `olddir /backup/logs` : 회전된 로그를 별도 경로에 보관

압축 및 파일명
- `compress` : 회전된 로그 gzip 압축
- `nocompress` : 압축하지 않음
- `delaycompress` : 가장 최근 회전된 로그는 다음 회전 시 압축
- `dateext` : 백업 파일명에 날짜 추가
- `dateformat -%Y%m%d` : 날짜 형식 지정
- `dateyesterday` : 백업 파일명에 전날 날짜 사용

파일 처리 및 권한
- `missingok` : 대상 로그가 없어도 오류를 발생시키지 않음
- `nomissingok` : 대상 로그가 없으면 오류 발생
- `notifempty` : 빈 로그 파일은 회전하지 않음
- `ifempty` : 빈 로그 파일도 회전
- `copytruncate` : 원본을 복사한 후 원본 내용 초기화
- `create 0644 app app` : 회전 후 지정 권한 및 소유자로 신규 파일 생성
- `nocreate` : 신규 로그 파일을 생성하지 않음
- `su app app` : 지정 사용자 및 그룹 권한으로 회전 수행

---
#### copytruncate와 create의 차이
copytruncate의 경우, 기존 로그 데이터를 백업 데이터로 복사 후, truncate 처리를 항 inode를 유지함.
create의 경우, 기존 로그 데이터를 이름을 변경하고, 새로 만드는 것 inode가 신규.

---
#### 설정 적용 및 테스트

설정 파일 검증 (실제 수행되지 않음)
```Bash
logrotate -d /etc/logrotate.d/myapp
```

상세 로그를 출력하면 서 실행
```Bash
logrotate -v /etc/logrotate.d/myapp
```

조건에 관계없이 강제 실행
```Bash
logrotate -vf /etc/logrotate.d/myapp
```