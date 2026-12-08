# TypeScript-এ Access Modifier: আপনার class-কে নিরাপদ রাখুন

ধরুন আপনি একটা ব্যাংক অ্যাকাউন্টের class লিখছেন। বাইরের যে কেউ যদি সরাসরি `balance` বদলে দিতে পারে, তাহলে বিপদ হবেই। TypeScript-এর access modifier ঠিক এই সমস্যার সমাধান। এগুলো ঠিক করে দেয়, class-এর কোন অংশ কে ব্যবহার করতে পারবে।

## চারটি modifier, একটি উদাহরণ

```ts
class BankAccount {
  public readonly accountNo: string;
  private balance = 0;
  protected owner: string;

  constructor(accountNo: string, owner: string) {
    this.accountNo = accountNo;
    this.owner = owner;
  }

  public deposit(amount: number) {
    this.balance += amount;
  }
}
```

- **public:** যেকোনো জায়গা থেকে ব্যবহার করা যায়। কিছু না লিখলে এটাই ডিফল্ট, তাই `deposit()` সবাই ডাকতে পারে।
- **private:** শুধু ওই class-এর ভেতরে পাওয়া যায়। `balance` তাই বাইরে থেকে ছোঁয়া যাবে না।
- **protected:** `private`-এর মতোই, তবে child class-ও ব্যবহার করতে পারে।
- **readonly:** একবার মান বসানোর পর আর বদলানো যায় না। `accountNo` তাই স্থির থাকে।

## ব্যবহার করলে কী হয়?

```ts
const acc = new BankAccount("A-101", "Rahim");

acc.deposit(500);      // ঠিক আছে
acc.balance = 9999;    // Error: private
acc.accountNo = "X";   // Error: readonly

class SavingsAccount extends BankAccount {
  show() { return this.owner; } // ঠিক আছে, protected
}
```

## উপসংহার

এই চারটি keyword কোডের উদ্দেশ্য পরিষ্কার করে আর ভুল আগেই ধরিয়ে দেয়। তবে একটা কথা মনে রাখবেন: এই যাচাই শুধু কম্পাইলের সময় হয়, রানটাইমে JavaScript-এ কিছুই থাকে না। তাই সত্যিকারের গোপন তথ্য শুধু `private`-এর ভরসায় রাখবেন না।