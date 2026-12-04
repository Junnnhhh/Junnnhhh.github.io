---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "instanceof 연산자"
categories: ['java']
tags: ['Java']
---

- **instanceof 연산자**
    
    > 참조 변수가 참조하고 있는 인스턴스의 실제 타입을 알아보기 위해 instanceof 연산자를 사용한다.
    주로 조건문에 사용되며, instanceof의 왼쪽에는 참조변수를 오른쪽에는 타입(클래스명)이 피연산자로 위치한다.
    > 
    
    ```java
    어떤 타입에 대한 instanceof 연산의 결과가 true라는 것은 검사한 타입으로 형변환이 가능하다는 것을 뜻한다.
    ```
    
    `instanceof를 위한 패턴매칭`  → 아래처럼 사용이 가능하다.
    
    ```java
    if(c instanceof FireEngine) {
    	FireEngine fe = (FireEngine)c;
    	fe.water();
    	...
    ```
    
    ```java
    if(c instanceof FireEngine fe) {
    	fe.water();
    	...
    ```
    
    ---
    
    `swtich문을 위한 패턴매칭` → JDK 21부터 참조형도 가능하게 확장되었다.
    
    ```java
    double getArea(Shape s) {
    	return switch(s) {
    		case Rectangle r -> r.getWitdth() * r.getHeight();
    		case Triangle t -> t.getWidth() * t.getHeight() * 0.5;
    		case Circle c -> c.getRadius() * c.getRadius() * Math.PI;
    		default -> -1.0; // 그 외 모든 case를 처리. s가 null인 경우 제외
    	|
    }
    ```
    
    <aside>
    💡
    
    **switch 식은 조건식의 참조변수가 null인 경우, 실행 중에 NullPoiterException을 발생. default는참조변수가 null인 경우를 처리하지 않는 점을 유의하자.** 
    
    아니면 아래와 같이 작성해도 된다. `(JDK 21 이상)`
    
    ```java
    double getArea(Shape s) {
    	return switch(s) {
    		case null -> 0; // s가 null이면 0을 반환. default보다 위에 놓는다.
    		...
    ```
    
    </aside>
    
    <aside>
    💡
    
    **null을 처리하는 case와 default를 아래와 같이 하나로 합칠 수도 있다. (null을 처리하는 case는 default 하고만 합칠 수 있다!)**
    
    ```java
    String type = switch(str) {
    	case String s when s.isEmpty() -> "empty String";
    	case String s when s.isBlank() -> "blank String";
    	
    	// null과 default를 하나의 case로 처리. null을 왼쪽에 놓아야 한다.
    	case null, default -> "null or String"; // 이 case는 제일 마지막에 와야한다.
    }
    ```
    
    </aside>