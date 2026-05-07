## 4. How do the four pillars of OOP — Inheritance, Polymorphism, Abstraction, and Encapsulation—help manage logic and reduce complexity in large-scale TypeScript projects?

In large-scale TypeScript projects, complexity can quickly become unmanageable. Object-Oriented Programming (OOP) provides a structured way to organize code, making it modular, maintainable, and scalable.

### **1. Encapsulation**
Encapsulation is the practice of bundling data and methods within a class and restricting direct access to internal states. In TypeScript, we use access modifiers like private, protected, and public.
* **How it helps:** It prevents external parts of the application from accidentally modifying an object's internal data, ensuring the logic remains predictable.

### **2. Inheritance**
Inheritance allows a class actually subclass to acquire properties and behaviors from another class called superclass.
* **How it helps:** It eliminates code duplication. Instead of writing the same logic for multiple objects, you define common logic in a parent class and extend it.

### **3. Polymorphism**
Polymorphism allows different classes to be treated as instances of the same parent class through a single interface, even though each class implements its own specific logic.
* **How it helps:** It allows you to write more generic and flexible code. For example, a single function can process a list of different objects as long as they share a common parent or interface.

### **4. Abstraction**
Abstraction focuses on hiding the complex implementation details and only exposing the essential features. This is achieved using abstract classes or interfaces.
* **How it helps:** It reduces cognitive load for developers. You only need to know *what* an object does (the interface) rather than *how* it does it the internal logic.

---

### **Some Practical Examples in TypeScript**

```typescript
// Abstraction: 
abstract class PaymentProcessor {
    constructor(protected amount: number) {} // Encapsulation: protected member
    abstract processPayment(): void;         // Abstract method
}

// Inheritance: 
class BkashPayment extends PaymentProcessor {
    processPayment(): void {
        console.log(`Paid ${this.amount} BDT using Bkash.`);
    }
}

class CardPayment extends PaymentProcessor {
    processPayment(): void {
        console.log(`Paid ${this.amount} BDT using Credit Card.`);
    }
}

// Polymorphism: 
const payments: PaymentProcessor[] = [
    new BkashPayment(500),
    new CardPayment(1200)
];

payments.forEach((p) => p.processPayment()); 
