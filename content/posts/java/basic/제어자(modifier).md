---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "제어자(modifier)"
categories: ['java']
tags: ['Java']
---

- **제어자(modifier)**
    
    > 제어자(modifier)는 클래스, 변수 또는 메서드의 선언부에 함께 사용되어 부가적인 의미를 부여한다.
    > 
    
    ```java
    접근 제어자 - public, protected, default, private
    그 외 - static, final, abstract, native, transient, synchronized, volatile, strictfp
    ```
    
    > 제어자는 클래스나 멤버 변수와 메서드에 주로 사용되며, 하나의 대상에 대해서 여러 제어자를 조합하여 사용하는 것이 가능하다.
    단, 접근 제어자는 한 번에 네 가지 중 하나만 선택해서 사용할 수 있다.
    즉, 하나의 대상에 대해서 public과 private을 함께 사용할 수 없다.
    > 
    
    ---
    
    #### static - 클래스의, 공통적인
    
    > 클래스 변수 (static 멤버 변수)는 인스턴스에 관계없이 같은 값을 갖는다.
    > 
    
    ```java
    static이 사용될 수 있는 곳 - 멤버변수, 메서드, 초기화 블럭
    ```
    
    `static 멤버변수`
    
    - 모든 인스턴스에 공통적으로 사용되는 클래스변수가 된다.
    - 클래스 변수는 인스턴스를 생성하지 않고도 사용 가능하다.
    - 클래스가 메모리에 로드될 때 생성된다.
    
    `static 메서드`
    
    - 인스턴스를 생성하지 않고도 호출이 가능한 static메서드가 된다.
    - static메서드 내에서는 인스턴스 멤버들을 직접 사용할 수 없다.
    
    ---
    
    #### final - 마지막의, 변경될 수 없는
    
    > 변수에 사용되면 값을 변경할 수 없는 상수가 되며, 메서드에 사용되면 오버라이딩을 할 수 없게 되고,
    클래스에 사용되면 자신을 확장하는 자손 클래스를 정의하지 못하게 된다.
    > 
    
    ```java
    final이 사용될 수 있는 곳 - 클래스, 메서드, 멤버변수, 지역변수
    ```
    
    `final 클래스`
    
    - 변경될 수 없는 클래스, 확장될 수 없는 클래스가 된다. 그래서 final로 지정된 클래스는 다른 클래스의 조상이 될 수 없다.
    
    `final 메서드`
    
    - 변경될 수 없는 메서드, final로 지정된 메서드는 오버라이딩을 통해 재정의될 수 없다.
    
    `final 멤버변수` , `final 지역변수`
    
    - 변수 앞에 final이 붙으면, 값을 변경할 수 없는 상수가 된다.
    
    ---
    
    **생성자를 이용한 final 멤버 변수의 초기화**
    
    > final이 붙은 변수는 상수이므로 일반적으로 선언과 초기화를 동시에 하지만, 인스턴스 변수의 경우 생성자에서 초기화 되도록 할 수 있다.
    
    클래스 내에 매개변수를 갖는 생성자를 선언하여, 인스턴스를 생성할 때, final이 붙은 멤버 변수를 초기화하는데 필요한 값을 생성자의 매개변수로부터 제공받는 것이다.
    > 
    
    ```java
    class Card2 {
        final int NUMBER;		// 상수지만 선언과 함께 초기화 하지 않고
        final String KIND;		// 생성자에서 단 한번만 초기화할 수 있다.
        static int width  = 100;
        static int height = 250;
    
        Card2(String kind, int num) {
            KIND = kind;
            NUMBER = num;
        }
    
        Card2() {
            this("HEART", 1);
        }
    
        public String toString() {
            return KIND +" "+ NUMBER;
        }
    }
    
    class FinalCardEx {
        public static void main(String args[]) {
            Card2 c = new Card2("HEART", 10);
    //		  c.NUMBER = 5;
            System.out.println(c.KIND);
            System.out.println(c.NUMBER);
            System.out.println(c); // System.out.println(c.toString());
        }
    }
    ```
    
    ---
    
    **abstarct - 추상의, 미완성의**
    
    > abstract는 ‘미완성’의 의미를 가지고 있다. 메서드의 선언부만 작성하고 실제 수행 내용은 구현하지 않은 추상 메서드를 선언하는데 사용된다.
    > 
    
    ```java
    abstract가 사용될 수 있는 곳 - 클래스, 메서드
    ```
    
    `abstract 클래스`
    
    - 클래스 내에 추상 메서드가 선언되어 있음을 의미한다.
    - 선언부만 작성하고 구현부는 작성하지 않은 추상 메서드임을 알린다.
