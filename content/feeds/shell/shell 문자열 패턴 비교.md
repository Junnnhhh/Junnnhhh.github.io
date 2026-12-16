---
title: "sh 문자열 패턴 비교"
date: 2026-12-04T00:00:00+09:00
draft: false
tags: [Shell, sh, Linux, 문자열]
---

#### 문자열이 특정 문자열로 끝나는지 확인하려면?

ex) MODULE로 끝나는 문자열

```Bash
#!/bin/bash

VALUE="FILE_MODULE"

if [[ "$VALUE" == *MODULE ]]; then
    echo "MODULE로 끝나는 문자열입니다."
fi
```

핵심 개념
- `[[ ]]` : Bash 조건식
- `==` : 문자열 또는 패턴 비교
- `*MODULE` : 앞에 어떤 문자열이 오든 `MODULE`로 끝나는 패턴
- `MODULE*` : `MODULE`로 시작하는 패턴