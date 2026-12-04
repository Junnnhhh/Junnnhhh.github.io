---
title: "sh에서 파일 읽기"
date: 2026-12-04T00:00:00+09:00
draft: false
tags: [Shell, sh, Linux]
---

파일 전체를 확인할 때는 `cat`, 앞뒤 일부만 볼 때는 `head`와 `tail`을 사용한다.

```sh
cat "file.txt"       # 전체 내용
head -n 10 "file.txt" # 처음 10줄
tail -n 10 "file.txt" # 마지막 10줄
tail -f "app.log"    # 추가되는 로그 계속 확인 (Ctrl+C로 종료)
```

한 줄씩 읽어서 처리하려면:

```sh
while IFS= read -r line || [ -n "$line" ]; do
    printf '%s\n' "$line"
done < "file.txt"
```

- `IFS=`: 줄 앞뒤 공백을 유지한다.
- `read -r`: 역슬래시를 그대로 읽는다.
- `|| [ -n "$line" ]`: 마지막 줄에 줄바꿈이 없어도 처리한다.
