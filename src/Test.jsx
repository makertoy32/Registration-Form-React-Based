import React from 'react';

const Test = () => {

    class MyClass {
        constructor(name) {
            this.name=name;
        }

        display(){
            return "My name is "+ this.name;
        }

    }
    class Child extends MyClass{
        constructor(name,age){
            super(name);
            this.age=age;
        }

        display2(){
            return this.display() + " and my age is " + this.age
        }
    }

    const Obj=new Child("abdullah",21);
    console.log(Obj.display2());

    return <div>Test</div>;
};

export default Test;