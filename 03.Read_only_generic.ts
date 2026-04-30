/*
  7 - Readonly
  -------
  by Anthony Fu (@antfu) #easy #built-in #readonly #object-keys

  ### Question

  Implement the built-in `Readonly<T>` generic without using it.

  Constructs a type with all properties of T set to readonly, meaning the properties of the constructed type cannot be reassigned.

  For example:

  ```ts
  interface Todo {
    title: string
    description: string
  }

  const todo: MyReadonly<Todo> = {
    title: "Hey",
    description: "foobar"
  }

  todo.title = "Hello" // Error: cannot reassign a readonly property
  todo.description = "barFoo" // Error: cannot reassign a readonly property
  ```

  > View on GitHub: https://tsch.js.org/7
*/

/* _____________ Your Code Here _____________ */
// T: This is the generic type parameter you pass in (like an interface or object type).

// keyof T: The keyof operator creates a union type of all the keys in T. For example, if T has properties name and age, keyof T becomes "name" | "age".

// [P in keyof T]: This is the syntax for a Mapped Type. It acts like a for...in loop. It iterates over every key in the union created by keyof T and assigns the current key to the variable P.

// readonly: This modifier is applied to each iterated key, making the resulting property immutable.

// T[P]: This is an indexed access type. It looks up the type of the property P on the original type T. So if the name property was a string, T["name"] evaluates to string.
type MyReadonly<T> = {
  readonly[ K in keyof T] : T[K]
}

/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils'

type cases = [
  Expect<Equal<MyReadonly<Todo1>, Readonly<Todo1>>>,
]

interface Todo1 {
  title: string
  description: string
  completed: boolean
  meta: {
    author: string
  }
}

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/7/answer
  > View solutions: https://tsch.js.org/7/solutions
  > More Challenges: https://tsch.js.org
*/
