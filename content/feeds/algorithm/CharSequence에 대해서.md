---
title: "DP (Dynamic programming) 란?"
date: 2026-12-30T12:00:00+09:00
draft: false
tags: [Algorithm, DP]
---

## DP (Dynamic programming) 란?
> 동적 계획법이라고 하며, 복잡한 문제를 작은 문제로 나누고, 작은 문제의 계산 결과를 저장하여 재사용하는 알고리즘 기법

**핵심**
- 큰 문제를 작은 문제로 나누어 해결한다.
- 이미 해결한 문제는 다시 계산하지 않는다.

### DP의 두 가지 구현 방식

#### Top-Down (하향식)
> 큰 문제에서 시작하여 작은 문제를 재귀적으로 해결하는 방식<br>
> 계산한 결과를 저장하는 기법을 **Memoization**이라고 한다.

```Java
int[] dp = new int[100];

public int fib(int n) {
    if (n <= 1) {
        return n;
    }

    // 이미 계산한 결과가 있다면 재사용
    if (dp[n] != 0) {
        return dp[n];
    }

    // 계산 결과를 저장
    dp[n] = fib(n - 1) + fib(n - 2);

    return dp[n];
}
```

#### Bottom-Up (상향식)
> 가장 작은 문제부터 해결하고, 그 결과를 이용해 점차 큰 문제를 해결하는 방식<br>
> 이처럼 테이블을 순차적으로 채우는 기법을 **Tabulation**이라고 한다.
```Java
public int fib(int n) {
    if (n <= 1) {
        return n;
    }

    int[] dp = new int[n + 1];

    dp[0] = 0;
    dp[1] = 1;

    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}
```

### DP를 사용할 수 있는 조건
1. Overlapping Subproblems (중복되는 부분 문제) 
→ 큰 문제를 작은 문제로 나누었을 때, 동일한 부분 문제가 반복적으로 등장
2. Optimal Substructure (최적 부분 구조)
→ 작은 문제의 최적해를 이용하여 큰 문제의 최적해를 구할 수 있는 구조

---
### 관련 알고리즘 문제
[프로그래머스 - 공원](https://school.programmers.co.kr/learn/courses/30/lessons/340198)
