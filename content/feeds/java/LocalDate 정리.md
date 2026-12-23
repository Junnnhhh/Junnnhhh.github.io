---
title: "LocalDate 정리"
date: 2026-12-23T22:00:00+09:00
draft: false
tags: [Java, 날짜, LocalDate]
---

> `java.time.LocalDate` 는  Java 8 이상에서만 가능<br><br>
> `import java.time.LocalDate;`<br>
> `import java.time.format.DateTimeFormatter;` 
---
#### 현재날짜 가져오기
```Java
LocalDate today = LocalDate.now();

// LocalDate.now()는 JVM의 기본 시간대를 기준으로 날짜를 가져옴
// 한국 시간대를 명시하고 싶으면 아래와 같이 사용
LocalDate today_kr = LocalDate.now(zoneId,of("Asia/Seoul"));
```

#### String → LocalDate 변환
```Java
String str = "2026.12.23";

DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy.MM.dd");
LocalDate date = LocalDate.parse(str, fmt);
```
---
#### 날짜 계산
```Java
date.plusMonths(1);   // 2027-01-23
date.minusMonths(1);  // 2026-11-23

date.plusDays(5);     // 2026-12-28
date.minusDays(5);    // 2026-12-18

date.plusYears(1);    // 2027-12-23
date.minusYears(1);   // 2025-12-23
```

> `LocalDate`는 **불편 객체(Immutable)**이므로 계산 결과를 다시 할당해야함.
```Java
date = date.minusMonths(1);
```
---
#### 날짜 대소 비교
- `date1.isAfter(date2) : 왼쪽 날짜가 이후인지 → boolean 리턴
- `date1.isBfore(date2) : 왼쪽 날짜가 이전인지 → boolean 리턴
- `date1.isEqual(date2) : 날짜가 동일한지 → boolean 리턴
- `date1.compareTo(date2) : 날짜 대소 비교 → 정수
  - `date1 > date2` → 양수
  - `date1 == date2` → 0
  - `date1 < date2` → 음수