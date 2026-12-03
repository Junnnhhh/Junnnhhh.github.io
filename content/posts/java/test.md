---
date: '2026-12-02T15:59:19+09:00'
draft: false
title: 'Java 컬렉션 기초: List와 Set의 차이'
description: '간단한 코드로 List와 Set의 중복 처리 방식과 활용 상황을 살펴봅니다.'
categories: ['java']
tags: ['Java', 'Collections']
---

> 카테고리와 게시글 화면 구성을 확인하기 위한 샘플 게시글입니다.

## List와 Set은 언제 사용할까?

Java에서 여러 값을 관리할 때 자주 사용하는 컬렉션이 `List`와 `Set`입니다.
데이터의 순서와 중복 허용 여부에 따라 적합한 자료구조를 선택할 수 있습니다.

## List: 순서와 중복을 유지하기

`List`는 원소의 순서를 유지하고 중복 값을 허용합니다.
인덱스로 특정 위치의 원소에 접근할 수 있습니다.

```java
import java.util.ArrayList;
import java.util.List;

List<String> languages = new ArrayList<>();
languages.add("Java");
languages.add("Kotlin");
languages.add("Java");

System.out.println(languages); // [Java, Kotlin, Java]
System.out.println(languages.get(0)); // Java
```

사용자가 선택한 항목의 순서를 보존하거나 같은 값이 여러 번 등장할 수 있는 데이터를 다룰 때 적합합니다.

## Set: 중복 제거하기

`Set`은 중복 원소를 허용하지 않습니다.
아래 예제의 `HashSet`은 원소의 반복 순서를 보장하지 않습니다.

```java
import java.util.HashSet;
import java.util.Set;

Set<String> languages = new HashSet<>();
languages.add("Java");
languages.add("Kotlin");
languages.add("Java");

System.out.println(languages.size()); // 2
System.out.println(languages.contains("Java")); // true
```

## 선택 기준

| 요구 사항 | 선택 예시 |
| --- | --- |
| 순서 유지, 중복 허용, 인덱스 접근 | `ArrayList` |
| 중복 제거, 반복 순서가 중요하지 않음 | `HashSet` |
| 중복 제거, 삽입 순서 유지 | `LinkedHashSet` |

컬렉션을 선택할 때는 먼저 데이터의 중복과 순서에 관한 요구 사항을 확인하면 좋습니다.
