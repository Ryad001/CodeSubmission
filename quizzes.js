// Each question: [text, [optionA, optionB, optionC, optionD], indexOfCorrectOption (0=A ... 3=D)]
// "graded" = how many questions count toward the mark; the rest are bonus.
const QUIZZES = {
  7: {
    title: "C++ Midterm Exam",
    graded: 20,
    questions: [
  // Fill in the blank: input / output
  ["Fill in the blank to display text on the screen:\n______ << \"Enter the first number: \";", ["cin", "cout", "endl", "double"], 1],
  ["Fill in the blank to get input from the user:\n______ >> number1;", ["cout", "endl", "cin", "int"], 2],
  ["Fill in the blank with the correct operator to receive input:\ncin ______ number2;", ["<<", ">>", "=", "+"], 1],
  ["Fill in the blank to link the text with the calculation:\ncout << \"Sum: \" ______ number1 + number2;", [">>", "=", "<<", "*"], 2],
  ["Fill in the blank to store the user's input in the quantity variable:\ncin >> ______;", ["productName", "price", "onSale", "quantity"], 3],
  ["Fill in the blank to display the value stored in price:\ncout << \"Price: $\" << ______ << endl;", ["\"price\"", "price", "cin", "double"], 1],
  ["Fill in the blank to calculate the total cost:\ncout << price ______ quantity;", ["+", "-", "*", "/"], 2],
  ["Fill in the blank to move to the next line after printing:\ncout << \"Hello\" << ______;", ["endl", "cin", "int", "bool"], 0],

  // Types of variables
  ["Which data type is best for storing a product name such as \"Pen\"?", ["int", "double", "string", "bool"], 2],
  ["Which data type is best for storing a quantity such as 3?", ["string", "int", "bool", "double"], 1],
  ["Which data type is best for storing a price such as 4.75?", ["int", "bool", "string", "double"], 3],
  ["Which data type is best for storing true or false (like onSale)?", ["bool", "int", "double", "string"], 0],
  ["Fill in the blank to declare a variable that can store a decimal number:\n______ number1;", ["int", "string", "double", "bool"], 2],
  ["In the calculator program, why were number1 and number2 declared as double?", ["To store text", "To allow decimal numbers", "To store true or false", "To display output"], 1],

  // Output of small code
  ["What will the following code display?\nint a = 10;\nint b = 4;\ncout << a - b;", ["14", "6", "40", "2"], 1],
  ["What will the following code display?\ncout << \"Total: \" << 5 * 3;", ["Total: 15", "Total: 8", "Total: 5 * 3", "15"], 0],
  ["What will the following code display?\ndouble x = 7;\ndouble y = 2;\ncout << x / y;", ["3", "3.5", "14", "9"], 1],
  ["What will the following code display?\nstring name = \"Sara\";\ncout << \"Hi \" << name;", ["Hi name", "Hi Sara", "Hi \"Sara\"", "Sara"], 1],
  ["What will the following code display?\nint q = 2;\nq = 6;\ncout << q;", ["2", "8", "6", "4"], 2],
  ["What will the following code display?\nbool onSale = 1;\ncout << onSale;", ["true", "1", "0", "onSale"], 1]
]
  },

  8: {
    title: "HTML and CSS",
    graded: 20,
    questions: [
  // About the template
  ["In the template, which element is at the very top of the page?", ["<footer>", "<nav>", "<header>", "<main>"], 2],
  ["In the template, which element comes directly below the header?", ["<nav>", "<footer>", "<article>", "<section>"], 0],
  ["In the template, which element is at the very bottom of the page?", ["<header>", "<main>", "<nav>", "<footer>"], 3],
  ["In the template, which big element holds the section and the article inside it?", ["<nav>", "<main>", "<header>", "<footer>"], 1],
  ["In the template, which element is placed directly inside <main>?", ["<footer>", "<nav>", "<header>", "<section>"], 3],
  ["In the template, which element is placed inside <section>?", ["<article>", "<header>", "<footer>", "<nav>"], 0],
  ["What is the correct order of the template elements from top to bottom?", ["<footer>, <main>, <nav>, <header>", "<header>, <nav>, <main>, <footer>", "<nav>, <header>, <footer>, <main>", "<main>, <header>, <nav>, <footer>"], 1],
  ["In the template, which element is NOT inside <main>?", ["<section>", "<article>", "<footer>", "All of them are inside <main>"], 2],
  ["Where would you put the website's name and logo in this template?", ["<footer>", "<header>", "<article>", "<section>"], 1],
  ["Where would you put the links Home, About and Contact in this template?", ["<nav>", "<footer>", "<article>", "<main>"], 0],
  ["In the template, a single news story is shown inside the section. Which element is best for it?", ["<nav>", "<header>", "<footer>", "<article>"], 3],
  ["Which code matches the structure of the template?", ["<main><header></header><footer></footer></main>", "<header></header><nav></nav><main><section><article></article></section></main><footer></footer>", "<footer></footer><nav></nav><main></main><header></header>", "<article><section><main></main></section></article>"], 1],

  // Only properties from the example set
  ["Which code makes the paragraph text red?", ["<p style=\"background-color: red;\">Hello</p>", "<p style=\"font-size: red;\">Hello</p>", "<p style=\"color: red;\">Hello</p>", "<p style=\"red: color;\">Hello</p>"], 2],
  ["What does this code do?\n<p style=\"background-color: orange;\">Hi</p>", ["Makes the text orange", "Makes the paragraph background orange", "Makes the text bigger", "Creates an orange heading"], 1],
  ["Fill in the blank to make the heading text bigger:\n<h1 style=\"______: 40px;\">Welcome</h1>", ["color", "background-color", "font-size", "href"], 2],
  ["What will this code display?\n<h1 style=\"color: purple;\">Nav Bar</h1>", ["A heading with purple text", "A heading with a purple background", "A purple paragraph", "A purple image"], 0],
  ["What does src do in this code?\n<img src=\"school.png\">", ["It changes the image color", "It tells the browser which image file to show", "It makes the image bigger", "It creates a link"], 1],
  ["Which symbol separates a property from its value in a style attribute?", ["Semicolon (;)", "Equals sign (=)", "Colon (:)", "Comma (,)"], 2],
  ["Which code makes a link that goes to Google?", ["<a src=\"https://www.google.com\">Google</a>", "<a href=\"https://www.google.com\">Google</a>", "<p href=\"https://www.google.com\">Google</p>", "<img href=\"https://www.google.com\">Google</img>"], 1],
  ["What will this code display?\n<p style=\"color: white; background-color: blue;\">ICT</p>", ["Blue text on a white background", "White text on a blue background", "Blue text on a blue background", "White text on a white background"], 1]
]
  },

  9: {
    title: "AP CSP Final Exam: Variables, Expressions, Swaps and Booleans",
    graded: 18,
    questions: [
  // Variables and Assignment
  ["What is displayed by the following program?\n\na ← 7\nb ← 3\na ← a + b\nb ← a - b\nDISPLAY(a)\nDISPLAY(b)\n\nChoose the two values in the order they are displayed.", ["10 3", "10 7", "7 3", "10 10"], 1],
  ["What is displayed by the following program?\n\nx ← 2\ny ← 5\nx ← x * y\ny ← x + y\nDISPLAY(x + y)", ["10", "15", "25", "35"], 2],
  ["Which of the following best describes the statement x ← x + 1?", ["It compares x to x + 1 and displays TRUE or FALSE.", "It is an equation that can never be true.", "It displays the value of x plus 1 without changing x.", "It calculates one more than the current value of x and stores the result in x."], 3],
  ["What is displayed by the following program?\n\nscore ← 12\nbonus ← 5\nscore ← score + bonus\nbonus ← score - 10\nscore ← bonus * 2\nDISPLAY(score)", ["14", "7", "17", "34"], 0],
  ["What is displayed by the following program?\n\np ← 3\nq ← 4\nr ← 5\np ← p + q * r\nq ← p - q * 2\nr ← q - r + p\nDISPLAY(r)", ["28", "33", "38", "15"], 1],

  // Math Expressions and Order of Operations
  ["What is displayed by the following statement?\n\nDISPLAY(20 - 6 / 3 * 2 + 1)", ["11", "20", "17", "21"], 2],
  ["What is displayed by the following statement?\n\nDISPLAY(37 MOD 8 + 2 * 3)", ["9", "15", "21", "11"], 3],
  ["Which of the following expressions can be used to determine whether the integer n is even?", ["n MOD 2 = 0", "n MOD 2 = 1", "n / 2 = 0", "n MOD 0 = 2"], 0],
  ["What is displayed by the following statement?\n\nDISPLAY(9 / 2 + 7 MOD 4)", ["6", "7", "7.5", "8.5"], 2],

  // Swap Algorithms
  ["A programmer wants to swap the values stored in variables a and b.\nWhich of the following code segments correctly swaps the values?", ["a ← b\nb ← a", "temp ← a\nb ← a\na ← temp", "a ← temp\ntemp ← b\nb ← a", "temp ← a\na ← b\nb ← temp"], 3],
  ["What is displayed by the following program?\n\na ← 20\nb ← 8\ntemp ← a\na ← b\nb ← temp\na ← a + 5\nb ← b - 6\nDISPLAY(a)\nDISPLAY(b)\n\nChoose the two values in the order they are displayed.", ["13 14", "25 2", "14 13", "8 20"], 0],
  ["What is displayed by the following program?\n\nx ← 6\ny ← 9\nz ← 12\ntemp ← y\ny ← x\nx ← z\nz ← temp\nDISPLAY(x)\nDISPLAY(y)\nDISPLAY(z)\n\nChoose the three values in the order they are displayed.", ["6 9 12", "12 6 9", "12 9 6", "9 12 6"], 1],
  ["Consider the following code segment, which swaps two values without a temporary variable.\n\na ← 6\nb ← 4\na ← a + b\nb ← a - b\na ← a - b\n\nWhich of the following is true after the code segment is executed?", ["a is 10 and b is 4.", "a is 6 and b is 4.", "a is 4 and b is 6.", "a is 10 and b is 6."], 2],

  // Boolean Expressions
  ["What is displayed by the following statement?\n\nDISPLAY((22 MOD 7 = 1) OR (4 * 3 > 15))", ["TRUE", "FALSE", "1", "15"], 0],
  ["What is displayed by the following statement?\n\nDISPLAY((5 * 4 > 18) AND ((25 MOD 4 = 2) OR (6 < 2)))", ["TRUE", "FALSE", "20", "The result cannot be determined."], 1],
  ["A store gives a discount to a customer if the customer is a member AND (the customer spent at least $50 OR it is the customer's birthday).\nThe variables are member, spent and birthday.\nWhich expression correctly represents this rule?", ["member AND spent >= 50 OR birthday", "member OR (spent >= 50 AND birthday)", "(member AND spent >= 50) AND birthday", "member AND (spent >= 50 OR birthday)"], 3],
  ["The variable n is assigned the value 12.\nWhich of the following expressions evaluates to TRUE?", ["n > 12", "n ≠ 12", "n >= 12", "NOT (n = 12)"], 2],
  ["What is displayed by the following program?\n\na ← 4\nb ← 9\na ← a + b\nb ← a MOD 5\nDISPLAY((a > 10) AND (b ≠ 3))", ["TRUE", "13", "3", "FALSE"], 3],

  // Bonus
  ["BONUS 1: What is displayed by the following program?\n\nx ← 7\ny ← 12\ntemp ← x\nx ← y\ny ← temp\nx ← x MOD y\nDISPLAY((x < y) AND (y MOD 2 = 1))", ["TRUE", "FALSE", "5", "7"], 0],
  ["BONUS 2: What is displayed by the following program?\n\na ← 10\nb ← 4\nc ← 6\na ← a - b * 2\nb ← a + c MOD 4\nc ← b * a - c\nDISPLAY((a = c) AND (b > a + c))", ["TRUE", "FALSE", "4", "2"], 1]
]
  }
};
