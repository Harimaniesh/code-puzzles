export const puzzles = [
  // BEGINNER LEVEL - Code Completion
  {
    id: 1,
    title: "Variable Declaration Basics",
    description: "Learn how to declare variables in JavaScript",
    difficulty: "beginner",
    category: "code-completion",
    points: 10,
    question: "Complete the code to declare a variable named 'age' with value 25:",
    code: "___ age = 25;\nconsole.log(age);",
    options: ["var", "let", "const", "all of the above"],
    correctAnswer: 3,
    explanation: "In JavaScript, you can use var, let, or const to declare variables. 'let' and 'const' are modern ES6 features, while 'var' is the older syntax.",
    requiredLevel: 1
  },
  {
    id: 2,
    title: "String Concatenation",
    description: "Combine strings using the + operator",
    difficulty: "beginner",
    category: "code-completion",
    points: 10,
    question: "Complete the code to concatenate two strings:",
    code: "let firstName = 'John';\nlet lastName = 'Doe';\nlet fullName = firstName ___ ' ' ___ lastName;",
    options: ["+, +", "&, &", "., .", "*, *"],
    correctAnswer: 0,
    explanation: "The + operator is used to concatenate (join) strings in JavaScript.",
    requiredLevel: 1
  },
  {
    id: 3,
    title: "Function Declaration",
    description: "Create a simple function",
    difficulty: "beginner",
    category: "code-completion",
    points: 15,
    question: "Complete the function declaration:",
    code: "___ greet(name) {\n  return 'Hello, ' + name;\n}",
    options: ["function", "func", "def", "fn"],
    correctAnswer: 0,
    explanation: "The 'function' keyword is used to declare functions in JavaScript.",
    requiredLevel: 1
  },
  {
    id: 4,
    title: "Array Creation",
    description: "Initialize an array with values",
    difficulty: "beginner",
    category: "code-completion",
    points: 10,
    question: "Complete the code to create an array of numbers:",
    code: "let numbers = ___1, 2, 3, 4, 5___;",
    options: ["( )", "{ }", "[ ]", "< >"],
    correctAnswer: 2,
    explanation: "Square brackets [ ] are used to create arrays in JavaScript.",
    requiredLevel: 1
  },

  // BEGINNER LEVEL - Debugging
  {
    id: 5,
    title: "Fix the Syntax Error",
    description: "Identify and fix the missing semicolon",
    difficulty: "beginner",
    category: "debugging",
    points: 15,
    question: "What's wrong with this code?",
    code: "let message = 'Hello World'\nconsole.log(message)",
    options: [
      "Missing semicolons",
      "Wrong variable name",
      "Missing quotes",
      "Nothing is wrong"
    ],
    correctAnswer: 0,
    explanation: "While JavaScript has automatic semicolon insertion, it's best practice to include semicolons explicitly to avoid potential issues.",
    requiredLevel: 1
  },
  {
    id: 6,
    title: "Undefined Variable",
    description: "Fix the reference error",
    difficulty: "beginner",
    category: "debugging",
    points: 15,
    question: "Why does this code throw an error?",
    code: "console.log(userName);\nlet userName = 'Alice';",
    options: [
      "Variable used before declaration",
      "Wrong console method",
      "Missing quotes",
      "Incorrect variable name"
    ],
    correctAnswer: 0,
    explanation: "Variables declared with 'let' and 'const' are not hoisted like 'var'. You must declare them before use.",
    requiredLevel: 1
  },

  // INTERMEDIATE LEVEL - Logic Problems
  {
    id: 7,
    title: "Conditional Logic",
    description: "Determine the output of conditional statements",
    difficulty: "intermediate",
    category: "logic",
    points: 20,
    question: "What will this code output?",
    code: "let x = 10;\nif (x > 5) {\n  console.log('A');\n} else {\n  console.log('B');\n}",
    options: ["A", "B", "AB", "Error"],
    correctAnswer: 0,
    explanation: "Since x (10) is greater than 5, the condition is true and 'A' is logged.",
    requiredLevel: 2
  },
  {
    id: 8,
    title: "Loop Iteration Count",
    description: "Calculate how many times a loop runs",
    difficulty: "intermediate",
    category: "logic",
    points: 25,
    question: "How many times will this loop execute?",
    code: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",
    options: ["4 times", "5 times", "6 times", "Infinite"],
    correctAnswer: 1,
    explanation: "The loop starts at 0 and runs while i < 5, so it executes for i = 0, 1, 2, 3, 4 (5 times total).",
    requiredLevel: 2
  },
  {
    id: 9,
    title: "Array Method Result",
    description: "Predict the output of array methods",
    difficulty: "intermediate",
    category: "logic",
    points: 25,
    question: "What is the result of this code?",
    code: "let arr = [1, 2, 3, 4, 5];\nlet result = arr.filter(x => x > 2);\nconsole.log(result.length);",
    options: ["2", "3", "4", "5"],
    correctAnswer: 1,
    explanation: "The filter method returns elements greater than 2: [3, 4, 5], which has a length of 3.",
    requiredLevel: 2
  },
  {
    id: 10,
    title: "String Method Chain",
    description: "Understand method chaining on strings",
    difficulty: "intermediate",
    category: "logic",
    points: 30,
    question: "What will this output?",
    code: "let str = 'hello world';\nlet result = str.toUpperCase().split(' ')[0];\nconsole.log(result);",
    options: ["HELLO", "hello", "WORLD", "world"],
    correctAnswer: 0,
    explanation: "The string is converted to uppercase ('HELLO WORLD'), split into an array ['HELLO', 'WORLD'], and the first element [0] is 'HELLO'.",
    requiredLevel: 2
  },

  // INTERMEDIATE LEVEL - Code Completion
  {
    id: 11,
    title: "Arrow Function Syntax",
    description: "Complete the arrow function",
    difficulty: "intermediate",
    category: "code-completion",
    points: 20,
    question: "Complete the arrow function to double a number:",
    code: "const double = (num) ___ num * 2;",
    options: ["->", "=>", ":", "="],
    correctAnswer: 1,
    explanation: "Arrow functions use the => syntax. The expression after => is implicitly returned.",
    requiredLevel: 2
  },
  {
    id: 12,
    title: "Object Destructuring",
    description: "Extract values from an object",
    difficulty: "intermediate",
    category: "code-completion",
    points: 25,
    question: "Complete the destructuring assignment:",
    code: "const person = { name: 'Alice', age: 30 };\nconst ___ name, age ___ = person;",
    options: ["( )", "[ ]", "{ }", "< >"],
    correctAnswer: 2,
    explanation: "Object destructuring uses curly braces { } to extract properties from objects.",
    requiredLevel: 2
  },

  // ADVANCED LEVEL - Logic Problems
  {
    id: 13,
    title: "Closure Behavior",
    description: "Understand closure scope",
    difficulty: "advanced",
    category: "logic",
    points: 40,
    question: "What will this code output?",
    code: "function outer() {\n  let count = 0;\n  return function inner() {\n    count++;\n    return count;\n  }\n}\nconst counter = outer();\nconsole.log(counter());\nconsole.log(counter());",
    options: ["1, 1", "1, 2", "0, 1", "2, 2"],
    correctAnswer: 1,
    explanation: "The inner function forms a closure over 'count'. Each call increments the same count variable, so outputs are 1, then 2.",
    requiredLevel: 3
  },
  {
    id: 14,
    title: "Async/Await Execution",
    description: "Predict async code execution order",
    difficulty: "advanced",
    category: "logic",
    points: 45,
    question: "What order will these log?",
    code: "console.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');",
    options: ["1, 2, 3, 4", "1, 4, 3, 2", "1, 4, 2, 3", "1, 3, 4, 2"],
    correctAnswer: 1,
    explanation: "Synchronous code runs first (1, 4), then microtasks/Promises (3), then macrotasks/setTimeout (2).",
    requiredLevel: 3
  },
  {
    id: 15,
    title: "Prototype Chain",
    description: "Understand JavaScript inheritance",
    difficulty: "advanced",
    category: "logic",
    points: 50,
    question: "What will this output?",
    code: "function Animal(name) {\n  this.name = name;\n}\nAnimal.prototype.speak = function() {\n  return 'Sound';\n}\nconst dog = new Animal('Rex');\nconsole.log(dog.speak());",
    options: ["undefined", "Sound", "Rex", "Error"],
    correctAnswer: 1,
    explanation: "The dog object inherits the speak method from Animal.prototype through the prototype chain.",
    requiredLevel: 3
  },

  // ADVANCED LEVEL - Debugging
  {
    id: 16,
    title: "This Binding Issue",
    description: "Fix the 'this' context problem",
    difficulty: "advanced",
    category: "debugging",
    points: 45,
    question: "Why does this code fail?",
    code: "const obj = {\n  value: 42,\n  getValue: function() {\n    setTimeout(function() {\n      console.log(this.value);\n    }, 100);\n  }\n};",
    options: [
      "Lost 'this' context in setTimeout",
      "Missing return statement",
      "Wrong function syntax",
      "Incorrect property access"
    ],
    correctAnswer: 0,
    explanation: "Regular functions in setTimeout lose the 'this' context. Use arrow functions or bind() to preserve it.",
    requiredLevel: 3
  },
  {
    id: 17,
    title: "Memory Leak Detection",
    description: "Identify the memory leak",
    difficulty: "advanced",
    category: "debugging",
    points: 50,
    question: "What causes a memory leak here?",
    code: "function createHandler() {\n  const data = new Array(1000000);\n  return function() {\n    console.log(data.length);\n  }\n}\nsetInterval(createHandler(), 1000);",
    options: [
      "Closure retains large array",
      "setInterval never cleared",
      "Array too large",
      "Both A and B"
    ],
    correctAnswer: 3,
    explanation: "The closure retains the large array, and setInterval runs forever without being cleared, causing memory to accumulate.",
    requiredLevel: 3
  },

  // ADVANCED LEVEL - Code Completion
  {
    id: 18,
    title: "Generator Function",
    description: "Complete the generator syntax",
    difficulty: "advanced",
    category: "code-completion",
    points: 40,
    question: "Complete the generator function:",
    code: "function___ numbers() {\n  yield 1;\n  yield 2;\n  yield 3;\n}",
    options: ["*", "#", "&", "@"],
    correctAnswer: 0,
    explanation: "Generator functions are declared with function* (asterisk) and use yield to produce values.",
    requiredLevel: 3
  },
  {
    id: 19,
    title: "Spread Operator Usage",
    description: "Use spread operator correctly",
    difficulty: "advanced",
    category: "code-completion",
    points: 35,
    question: "Complete the code to merge arrays:",
    code: "const arr1 = [1, 2, 3];\nconst arr2 = [4, 5, 6];\nconst merged = [___arr1, ...arr2];",
    options: ["...", "***", "+++", "&&&"],
    correctAnswer: 0,
    explanation: "The spread operator (...) expands array elements. It's used to merge or copy arrays.",
    requiredLevel: 3
  },
  {
    id: 20,
    title: "Class Constructor",
    description: "Complete the ES6 class syntax",
    difficulty: "advanced",
    category: "code-completion",
    points: 40,
    question: "Complete the class constructor:",
    code: "class Person {\n  ___(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}",
    options: ["constructor", "init", "create", "new"],
    correctAnswer: 0,
    explanation: "The constructor method is a special method for creating and initializing objects created with a class.",
    requiredLevel: 3
  }
];

export const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'beginner':
      return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    case 'intermediate':
      return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    case 'advanced':
      return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

export const getCategoryIcon = (category) => {
  switch (category) {
    case 'code-completion':
      return '📝';
    case 'debugging':
      return '🐛';
    case 'logic':
      return '🧩';
    case 'syntax':
      return '⚡';
    default:
      return '💡';
  }
};