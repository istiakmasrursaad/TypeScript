## 1. Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

### **The "any" Type: A Type Safety Hole**

The any type tells TypeScript to completely bypass type checking. It is called a "hole" because:

- It allows to access properties or methods that don't exist without any compile-time errors.
- It spreads through the code, making the application prone to runtime crashes.

### **The "unknown" Type: The Safer Choice**

unknown is the type-safe version of any.

- it cannot perform any operations like calling methods on an unknown value until you explicitly check its type. This forces developers to handle data safely.

### **Type Narrowing**

Type narrowing is the technique of refining a variable from a broader type to a more specific type using logical checks (type guards like typeof or instanceof).

```typescript
let dataAny: any = "Hello";
dataAny.doSomething(); // Here No compiler error but it will crash at runtime.

let dataUnknown: unknown = "Hello";
dataUnknown.toUpperCase(); // Error: Object is of type 'unknown'.

// Type Narrowing
if (typeof dataUnknown === "string") {
  console.log(dataUnknown.toUpperCase()); 
}
```
