---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "제어자(modifier)의 조합"
categories: ['java']
tags: ['Java']
---

- **제어자(modifier)의 조합**
    
    ```java
    1. 메서드에 static과 abstract를 함께 사용할 수 없다.
    - static 메서드는 몸통이 있는 메서드에만 사용할 수 있기 때문이다.
    
    2. 클래스에 abstract와 final을 동시에 사용할 수 없다.
    - 클래스에 사용되는 final은 클래스를 확장할 수 없다는 의미이고 abstract는 상속을 통해서 완성되어야 한다는 의미이므로 서로 모순되기 때문이다.
    
    3. abstract 메서드의 접근 제어자가 private일 수 없다.
    - abstract 메서드는 자손클래스에서 구현해주어야 하는데 접근 제어자가 private이면, 자손클래스에서 접근할 수 없기 때문이다.
    
    4. 메서드에 private과 final을 같이 사용할 필요는 없다.
    - 접근 제어자가 private인 메서드는 오버라이딩될 수 없기 때문이다. 이 둘 중 하나만 사용해도 의미가 충분하다.
    ```
    
