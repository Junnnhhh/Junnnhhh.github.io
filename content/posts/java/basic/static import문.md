---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "static import문"
categories: ['java']
tags: ['Java']
---

- **static import문**
    
    > import문을 사용하면 클래스의 패키지 이름을 생략할 수 있는 것과 같이 static import문을 사용하면 static멤버를 호출할 때,
    클래스 이름을 생략할 수 있다. 특정 클래스의 static멤버를 자주 사용할 때 편리하고, 코드도 간결해진다.
    > 
    
    ```java
    import static java.lang.Integer.*; // Integer클래스의 모든 static메서드
    import static java.lang.Math.random; // Math.random()만, 괄호 안붙임.
    import static java.lang.System.out; // System.out을 out만으로 참조가능
    ```
    
    ```java
    import static java.lang.System.out;
    import static java.lang.Math.*;
    
    class StaticImportEx {
        public static void main(String[] args) {
            // System.out.println(Math.random());
            out.println(random());
    
            // System.out.println("Math.PI :"+Math.PI);
            out.println("Math.PI :" + PI);
        }
    }
    ```
    
