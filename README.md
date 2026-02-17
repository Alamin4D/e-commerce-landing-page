# SwiftCart - E-Commerce Website

A modern, responsive e-commerce website built with pure HTML, CSS, and Vanilla JavaScript.

## Features

- **Navbar**: Logo, navigation menu, and cart icon with item count
- **Hero Section**: Attractive banner with call-to-action button
- **Features Section**: Highlights like Fast Delivery, 24/7 Support, Secure Payment, Easy Returns
- **Trending Products**: Top 3 products display
- **Product Catalog**: Dynamic category filtering, product grid with cards
- **Product Cards**: Image, title, price, category badge, rating, Details & Add to Cart buttons
- **Product Modal**: Full product details with Buy Now option
- **Shopping Cart**: Add/remove items, quantity adjustment, total calculation
- **Newsletter**: Email subscription form
- **Footer**: Quick links, social media icons, copyright
- **Responsive Design**: Mobile-friendly layout
- **LocalStorage**: Cart persistence
- **Loading Spinner**: Shows while fetching API data
- **Active State**: Highlights currently selected category

## Technology Stack

- HTML5
- CSS3 (Custom styling with responsive design)
- Vanilla JavaScript (ES6+)
- Font Awesome (Icons)
- Fake Store API (Product data)

## How to Run

Simply open `index.html` in your web browser. No build process required!

```
Open index.html in Chrome, Firefox, Safari, or Edge.
```

---

# JavaScript প্রশ্নোত্তর (JavaScript Q&A in Bangla)

## ১) null এবং undefined এর মধ্যে পার্থক্য কী?

**null** এবং **undefined** উভয়ই JavaScript-এ empty বা absence value বোঝাতে ব্যবহৃত হয়, কিন্তু এদের মধ্যে গুরুত্বপূর্ণ পার্থক্য রয়েছে:

| বৈশিষ্ট্য | null | undefined |
|-----------|------|-----------|
| **অর্থ** | এটি একটি intentional absence of value (ইচ্ছাকৃতভাবে খালি করা) | এটি একটি variable declare করা হয়েছে কিন্তু value assign করা হয়নি |
| **Type** | `typeof null` returns `"object"` (এটি JavaScript-এর একটি bug) | `typeof undefined` returns `"undefined"` |
| **Assignment** | Developer manually assign করে | JavaScript automatically assign করে |
| **Example** | `let name = null;` | `let age;` (value assign না করলে undefined) |

**উদাহরণ:**
```javascript
let person = null;
let phone;
console.log(person);
console.log(phone);
```

---

## ২) JavaScript-এ map() ফাংশনের ব্যবহার কী? এটি forEach() থেকে কীভাবে আলাদা?

**map() ফাংশন:**
- `map()` একটি array-এর প্রতিটি element-এর উপর একটি function চালিয়ে একটি **নতুন array** তৈরি করে।
- এটি মূল array-কে পরিবর্তন করে না (immutable)।
- এটি সবসময় একটি নতুন array return করে।

**forEach() ফাংশন:**
- `forEach()` একটি array-এর প্রতিটি element-এর উপর একটি function চালায় কিন্তু **কোনো value return করে না**।
- এটি শুধুমাত্র side effects-এর জন্য ব্যবহৃত হয় (যেমন: console.log, DOM manipulation)।

**পার্থক্য:**

| বৈশিষ্ট্য | map() | forEach() |
|-----------|-------|-----------|
| **Return Value** | নতুন array return করে | undefined return করে |
| **Use Case** | Data transformation-এর জন্য | Side effects-এর জন্য |
| **Chaining** | অন্যান্য array methods-এর সাথে chain করা যায় | Chain করা যায় না |
| **Original Array** | পরিবর্তন করে না | পরিবর্তন করে না |

**উদাহরণ:**
```javascript
const numbers = [1, 2, 3, 4, 5];

// map()
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// forEach()
numbers.forEach(num => console.log(num)); 
```

---

## ৩) == এবং === এর মধ্যে পার্থক্য কী?

**== (Loose Equality):**
- এটি শুধুমাত্র **value** compare করে।
- Type conversion (type coercion) করে থাকে।
- ভিন্ন type-এর values compare করা যায়।

**=== (Strict Equality):**
- এটি **value এবং type** উভয়ই compare করে।
- কোনো type conversion করে না।
- একই type-এর values হলেই compare করে।

**পার্থক্য:**

| বৈশিষ্ট্য | == | === |
|-----------|----|-----|
| **Type Conversion** | করে | করে না |
| **Comparison** | শুধু value | value + type |
| **Recommendation** | এড়িয়ে চলা উচিত | ব্যবহার করা উচিত |

**উদাহরণ:**
```javascript
console.log(5 == "5");
console.log(5 === "5");

console.log(0 == false);
console.log(0 === false);  

console.log(null == undefined);
console.log(null === undefined);  
```

---

## ৪) API data fetch করার ক্ষেত্রে async/await-এর গুরুত্ব কী?

**async/await** হলো JavaScript-এ asynchronous code লেখার একটি modern এবং clean উপায়।

**গুরুত্ব:**

১. **Code Readability:** async/await ব্যবহার করলে code দেখতে synchronous-এর মতো লাগে, যা পড়া এবং বোঝা সহজ।

২. **Error Handling:** try-catch ব্যবহার করে সহজেই error handle করা যায়।

৩. **Promise Chain এড়ানো:** `.then()` chain ব্যবহার না করে সরাসরি code লেখা যায়।

৪. **Debugging:** Debugger-এ step-by-step debug করা সহজ হয়।

**উদাহরণ:**
```javascript
// async/await
async function fetchProducts() {
  try {
    const response = await fetch('https://api.example.com/products');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}

fetch('https://api.example.com/products')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

---

## ৫) JavaScript-এ Scope-এর ধারণা ব্যাখ্যা করুন (Global, Function, Block)।

**Scope** হলো একটি নির্দিষ্ট area বা region যেখানে একটি variable accessible বা ব্যবহারযোগ্য থাকে।

### তিন প্রকার Scope রয়েছে:

**১. Global Scope:**
- যেসব variable কোনো function বা block-এর বাইরে declare করা হয়।
- এগুলো পুরো program-এ যেকোনো জায়গা থেকে access করা যায়।

```javascript
let globalVar = "I am global";

function myFunction() {
  console.log(globalVar);
}
console.log(globalVar);
```

**২. Function Scope (Local Scope):**
- যেসব variable কোনো function-এর ভিতরে declare করা হয়।
- এগুলো শুধুমাত্র সেই function-এর ভিতরে access করা যায়।

```javascript
function myFunction() {
  let functionVar = "I am local";
  console.log(functionVar);
}
console.log(functionVar);
```

**৩. Block Scope:**
- যেসব variable `{}` (curly braces) এর ভিতরে `let` বা `const` দিয়ে declare করা হয়।
- এগুলো শুধুমাত্র সেই block-এর ভিতরে access করা যায়।
- `var` দিয়ে declare করলে block scope কাজ করে না।

```javascript
if (true) {
  let blockVar = "I am block scoped";
  const blockConst = "I am also block scoped";
  var blockVarOld = "I am function scoped";
}
console.log(blockVar);      // Error: blockVar is not defined
console.log(blockConst);    // Error: blockConst is not defined
console.log(blockVarOld);   // access করা যাবে (var function scoped)
```

**সারসংক্ষেপ:**
| Scope Type | Declare Keyword | Accessible Area |
|------------|----------------|-----------------|
| Global | var, let, const | পুরো program |
| Function | var, let, const | function-এর ভিতরে |
| Block | let, const | block-এর ভিতরে `{}` |

---


```
SwiftCart/
├── index.html      # Main HTML file
├── style.css      # CSS styles
├── app.js         # JavaScript functionality
├── README.md      # Documentation
└── images/        # Static images (if any)
```

## Live Link

[https://spectacular-narwhal-ad6fd9.netlify.app/]

## GitHub Repository

[https://github.com/Alamin4D/e-commerce-landing-page]

---

**Developed with ❤️ using HTML, CSS, and Vanilla JavaScript**
