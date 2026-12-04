---
date: '2026-12-04T00:00:00+09:00'
draft: false
title: "super() - 조상 클래스의 생성자"
categories: ['java']
tags: ['Java']
---

- **super() - 조상 클래스의 생성자**
    
    > this()와 마찬가지로 super() 역시 생성자이다.
    this()는 같은 클래스의 다른 생성자를 호출하는 데 사용되고, super()는 조상 클래스의 생성자를 호출하는데 사용된다.
    > 
    
    ```
    생성자 첫 줄에 생성자 this() 또는 super()를 호출해야 한다. 그렇지 않으면 컴파일러가 자동적으로 'super();'를 생성자의 첫 줄에 삽입한다. (Oject 클래스 제외)
    ```
    
    ```java
    class PointEx {
        public static void main(String args[]) {
            Point3D p3 = new Point3D(1,2,3);
        }
    }
    
    class Point2 {
        int x, y;
    
        Point2(int x, int y) {
            this.x = x;
            this.y = y;
        }
    
        String getLocation() {
            return "x :" + x + ", y :"+ y;
        }
    }
    class Point3D extends Point2 {
        int z;
    
        Point3D(int x, int y, int z) {
            //super(x,y);
            this.x = x;
            this.y = y;
            this.z = z;
        }
    
        String getLocation() {	// 오버라이딩
            return "x :" + x + ", y :"+ y + ", z :" + z;
        }
    }
    ```
    
    주석으로 표시된 `super(x, y)` 가 없으면 자동적으로 컴파일러가 `super()` 을 넣어주고 해당 조상 클래스 생성자 호출하는 부분을 꺼내는데,
    조상 클래스에는 인자가 없는 생성자가 존재하지 않아 컴파일 오류가 발생한다.
    
    해결하려면 조상 클래스에 Point2() 생성자를 선언하거나 저 주석이 있는 부분을 작성하면 된다.
    
