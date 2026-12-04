---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "초기화 블럭(initialization block)"
categories: ['java']
tags: ['Java']
---

- **초기화 블럭(initialization block)**
    
    > `클래스 초기화 블럭` → 클래스 변수의 복잡한 초기화에 사용
    `인스턴스 초기화 블럭` → 인스턴스 변수의 복잡한 초기화에 사용
    > 
    
    초기화 블럭 내에는 조건문, 반복문, 예외처리구문 등을 자유롭게 사용할 수 있으므로, 초기화 작업이 복잡하여 명시적 초기화만으로는 부족한 경우,
    초기화 블럭을 사용한다.
    
    ```java
    class InitBlock {
    	static { /* 클래스 초기화 블럭 입니다.*/ }
    	
    	{ /* 인스턴스 초기화 블럭 입니다. */ }
    	
    	// ...
    }
    ```
    
    클래스 초기화 블럭은 클래스가 메모리에 처음 로딩될 때 한번만 수행되며, 인스턴스 초기화 블럭은 생성자와 같이 인스턴스를 생성할 때 마다 수행된다.
    
    <aside>
    💡
    
    **생성자보다 인스턴스 초기화 블럭이 먼저 수행된다**
    
    </aside>
    
    ```java
    Car() {
    	count++;
    	serialNo = count;
    	// ...
    }
    
    Car(String color, String gearType) {
    	count++;
    	serialNo = count;
    	// ...
    }
    
    // 중복되는 부분이 있음. 이걸 인스턴스 초기화를 사용하면
    ```
    
    ```java
    {
    	count++;
    	serialNo = count;
    }
    
    Car() {
    	// ...
    }
    
    Car(String color, String gearType) {
    	// ...
    }
    ```
    
