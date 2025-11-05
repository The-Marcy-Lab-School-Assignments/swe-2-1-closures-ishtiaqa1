# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

Your response here...
According to [Marcy GitBook](https://marcylabschool.gitbook.io/marcy-lab-school-docs/mod-2-oop/1-encapsulation-factories-and-closure), **encapsulation** is bundling **data** and **methods** that operate that data into a single **object**. Encapsulation also benefits us in allowing us to manipulate data predictably and consistently, while protecting it. It also allows us to refer to the **object** with the powerful tool `this`.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

Your response here...
 **Closures** are when an inner **function** maintains references to variables in its surrounding **scope** or outer function. This is to allow for things like **data hiding**, and also increases our codes predictability and consistency. Closures allow us to associate data with functions that operate on that data. So they allow us to protect data while predictably and consistently manipulate that data within the scope of an outer function.

 This example is a **closure** because `multiplyNumsBy` returns a **array method** that has a **callback function**, which also accesses one of the **parameters**, `multiplier` of `multiplyNumsBy`.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise() {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

Your response here...

The `this` keyword is a powerful tool that allows us to refer to the object it is being referred from. We can likely think of it as programming with context.

The `makeNoise` method is not working properly in terms of using the `this` keyword on the `name` and `species` properties and instead returning `undefined` because the method is an **arrow function** instead of a **function expression** which would have `animal` as their **surrounding scope** instead of `makeAnimal` like the arrow function does.
