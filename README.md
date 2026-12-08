# TypeScript Assignment

This assignment covers core TypeScript concepts through two short blog posts and a set of practical coding solutions.

## Overview

- **Blog posts:** two beginner-friendly posts (150–300 words each) explaining `type` vs `interface` and access modifiers in TypeScript OOP.
- **Solutions:** a single `solutions.ts` file with small functions and classes that put those concepts into practice.

## Blog Posts

| Topic | Bangla |
| --- | --- |
| Type vs Interface | [type-vs-interface.md](./type-vs-interface.md) |
| Access Modifiers | [access-modifiers.md](./access-modifiers.md) |

## Solutions

All code lives in [solutions.ts](./solutions.ts). It includes:

- `multiplyValue`: default parameter values
- `processInput`: union types and type narrowing
- `formatCoordinate`: tuples and `readonly`
- `concatenateArrays`: generics with rest parameters
- `getPopularCourses`: interfaces and array filtering
- `pluckValues`: generics with `keyof`
- `Employee` and `Manager`: inheritance with `private` and `protected`
- `validateAgeAsync`: async functions and `Promise`

## Running the Code

```bash
npx tsc solutions.ts
```