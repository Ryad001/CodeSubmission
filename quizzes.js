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
  ["What is displayed by the following program?\n\na ← 15\nb ← 4\nc ← a MOD b + 2\na ← a - c * 2\nb ← c + a MOD 3\nDISPLAY((a = c) AND NOT (b < 7))\nDISPLAY(NOT (a = c) OR (b MOD 2 = 0))\n\nChoose the two values in the order they are displayed.", ["TRUE TRUE", "FALSE TRUE", "FALSE FALSE", "TRUE FALSE"], 3],  ["The variable n is assigned the value 12.\nWhich of the following expressions evaluates to TRUE?", ["n > 12", "n ≠ 12", "n >= 12", "NOT (n = 12)"], 2],
  ["What is displayed by the following program?\n\na ← 4\nb ← 9\na ← a + b\nb ← a MOD 5\nDISPLAY((a > 10) AND (b ≠ 3))", ["TRUE", "13", "3", "FALSE"], 3],

  // Bonus
  ["BONUS 1: What is displayed by the following program?\n\nx ← 7\ny ← 12\ntemp ← x\nx ← y\ny ← temp\nx ← x MOD y\nDISPLAY((x < y) AND (y MOD 2 = 1))", ["TRUE", "FALSE", "5", "7"], 0],
  ["BONUS 2: What is displayed by the following program?\n\na ← 10\nb ← 4\nc ← 6\na ← a - b * 2\nb ← a + c MOD 4\nc ← b * a - c\nDISPLAY((a = c) AND (b > a + c))", ["TRUE", "FALSE", "4", "2"], 1]
]
  },
  10: {
    title: "AP CSP Unit 3: Algorithms and Programming",
    graded: 20,
    questions: [
  // Variables and MOD
  ["What is displayed by the following program?\n\na ← 12\nb ← 5\na ← a - 2\nc ← a / 5\nDISPLAY(c)\nDISPLAY(a)\nDISPLAY(b)\n\nChoose the values in the order they are displayed.", ["10 2 5", "2 10 5", "2 5 10", "12 2 5"], 1],
  ["What is displayed by the following program?\n\na ← 23 MOD 6\nb ← 4 MOD 9\nDISPLAY(a + b)", ["20", "5", "9", "1"], 2],

  // RANDOM and probability
  ["The following statement is run many times.\n\nDISPLAY(RANDOM(1, 20) > 15)\n\nAbout what percent of the time will TRUE be displayed?", ["20%", "25%", "75%", "80%"], 1],
  ["The following program should display TRUE about 60% of the time.\n\nx ← RANDOM(1, 10)\nIF (<MISSING CONDITION>)\n{\n  DISPLAY(\"TRUE\")\n}\nELSE\n{\n  DISPLAY(\"FALSE\")\n}\n\nWhich of the following can replace <MISSING CONDITION>?", ["x ≤ 6", "x < 6", "x > 6", "x ≥ 6"], 0],

  // Loops
  ["What is displayed by the following program?\n\nx ← 10\nREPEAT UNTIL (x ≤ 4)\n{\n  x ← x - 3\n}\nDISPLAY(x)", ["1", "4", "7", "The loop never ends."], 1],
  ["What is displayed by the following program?\n\nx ← 3\nREPEAT 3 TIMES\n{\n  x ← x + x\n  DISPLAY(x)\n}\n\nChoose the values in the order they are displayed.", ["24", "6 12 24", "3 6 12", "6 9 12"], 1],
  ["What is displayed by the following program?\n\nx ← 0\nREPEAT 5 TIMES\n{\n  REPEAT 2 TIMES\n  {\n    x ← x + 3\n  }\n}\nDISPLAY(x)", ["30", "15", "10", "16"], 0],

  // Selection and Boolean logic
  ["What is displayed by the following program?\n\nx ← 8\ny ← 3\nIF (x > 5)\n{\n  DISPLAY(\"A\")\n}\nIF (x < y)\n{\n  DISPLAY(\"B\")\n}\nELSE\n{\n  DISPLAY(\"C\")\n}\n\nChoose the values in the order they are displayed.", ["A", "A B", "A C", "C"], 2],
  ["How many times is \"x\" displayed by the following program?\n\na ← 1\nREPEAT 8 TIMES\n{\n  IF (a MOD 4 = 0)\n  {\n    DISPLAY(\"x\")\n  }\n  a ← a + 1\n}", ["1", "2", "4", "8"], 1],
  ["Which of the following expressions evaluates to FALSE for every possible value of the Boolean variable A?", ["A OR NOT(A)", "A AND NOT(A)", "A AND TRUE", "NOT(A) OR A"], 1],

  // Algorithm concepts (College Board style)
  ["A user is asked to enter a whole number. The user enters 4. The program then runs the following code.\n\nnum ← INPUT()\nb ← RANDOM(num, 7)\nc ← b - 7\nDISPLAY(c)\n\nWhich of the following could be displayed as a result?", ["-4", "1", "-2", "2"], 2],
  ["A programmer wants a program to input two numbers, a and b, and display the value of (a * b) + a. The program has the following five steps.\n\nI.   a ← INPUT()\nII.  b ← INPUT()\nIII. prod ← a * b\nIV.  total ← prod + a\nV.   DISPLAY(total)\n\nWhich of the following orders of the steps will correctly accomplish this?", ["III, I, II, IV, V", "I, II, IV, III, V", "I, II, III, IV, V", "I, III, II, IV, V"], 2],

  // Procedures and parameters
  ["What is displayed by the following program?\n\nDISPLAY(calc(4, 6))\nPROCEDURE calc(a, b)\n{\n  b ← b - 1\n  c ← a * b\n  RETURN(c)\n}", ["24", "10", "9", "20"], 3],
  ["Consider the following procedure.\n\nPROCEDURE mystery(a, b)\n{\n  RETURN(a MOD b)\n}\n\nWhat is displayed by the following statement?\n\nDISPLAY(mystery(10, 4) + mystery(4, 10))", ["6", "2", "4", "14"], 0],
  ["The procedure below should return 3 when it is called with mystery(9).\n\nPROCEDURE mystery(num)\n{\n  REPEAT UNTIL (<MISSING CONDITION>)\n  {\n    num ← num - 2\n  }\n  RETURN(num)\n}\n\nWhich of the following can replace <MISSING CONDITION>?", ["num < 3", "num < 5", "num > 3", "num = 4"], 1],

  // Lists
  ["What is displayed by the following program?\n\nlist ← [6, 10, 14, 2]\nsum ← 0\nFOR EACH item IN list\n{\n  sum ← sum + item\n}\nDISPLAY(sum / LENGTH(list))", ["32", "6", "8", "10"], 2],
  ["Index positions in a list start at 1. What is displayed by the following program?\n\nx ← 13\narr ← [\"Red\", \"Green\", \"Blue\"]\nDISPLAY(arr[(x - LENGTH(arr)) MOD 5])", ["Red", "Green", "Blue", "The code causes an error."], 3],
  ["A programmer writes code to find the smallest value in a list that might contain only large numbers. Which is the best way to start the variable min?", ["min ← 0", "min ← 1", "min ← list[1]", "min ← LENGTH(list)"], 2],
  
  //Robots
  ["A robot is on a 5 × 5 grid with no blocked squares (row 1 is the top row, column 1 is the left column). It starts at row 5, column 1, facing up. The goal is at row 3, column 5.\n\nWhich of the following programs moves the robot to the goal?", ["\nREPEAT 2 TIMES { MOVE_FORWARD() }\nROTATE_LEFT()\nREPEAT 4 TIMES { MOVE_FORWARD() }", "\nREPEAT 2 TIMES { MOVE_FORWARD() }\nROTATE_RIGHT()\nREPEAT 4 TIMES { MOVE_FORWARD() }", "\nREPEAT 3 TIMES { MOVE_FORWARD() }\nROTATE_RIGHT()\nREPEAT 4 TIMES { MOVE_FORWARD() }", "\nREPEAT 2 TIMES { MOVE_FORWARD() }\nROTATE_RIGHT()\nREPEAT 3 TIMES { MOVE_FORWARD() }"], 1, "robot_q1_question.png"],
  ["A robot is on a 5 × 5 grid (row 1 is the top row, column 1 is the left column). The only blocked square is at row 2, column 4. The robot starts at row 2, column 1, facing right. The condition CAN_MOVE(forward) is TRUE when the square in front of the robot is open.\n\nREPEAT UNTIL (NOT(CAN_MOVE(forward)))\n{\n  MOVE_FORWARD()\n}\nROTATE_LEFT()\n\nWhere is the robot after the program runs?", ["Row 2, column 4, facing up", "Row 2, column 3, facing right", "Row 1, column 3, facing up", "Row 2, column 3, facing up"], 3,"robot_q2_question.png"],
  
  // Bonus
  ["BONUS 1: What is displayed by the following program?\n\nPROCEDURE mystery(target, list)\n{\n  found ← false\n  FOR EACH item IN list\n  {\n    IF (item = target)\n    {\n      found ← true\n    }\n    ELSE\n    {\n      found ← false\n    }\n  }\n  RETURN(found)\n}\nDISPLAY(mystery(\"red\", [\"red\", \"blue\", \"red\"]))", ["TRUE", "FALSE", "red", "The procedure never ends."], 0],
  ["BONUS 2: Consider the following procedure.\n\nPROCEDURE mystery(A, B)\n{\n  IF (A AND NOT(A))\n  {\n    RETURN(FALSE)\n  }\n  IF (B OR NOT(B))\n  {\n    RETURN(TRUE)\n  }\n  RETURN(FALSE)\n}\n\nWhich of the following describes the value returned?", ["FALSE no matter what A and B are", "TRUE no matter what A and B are", "TRUE only when B is TRUE", "FALSE only when A is TRUE"], 1]

    ]
},

  11: {
    title: "AP CSP Final Exam: Procedures and Procedural Abstraction",
    graded: 18,
    questions: [
  // Tracing procedure calls, DISPLAY and RETURN
  ["What is displayed by the following program?\n\nPROCEDURE showPair(word, n)\n{\n  DISPLAY(word)\n  DISPLAY(n)\n  DISPLAY(word)\n}\nshowPair(\"A\", 1)\nshowPair(\"B\", 2)\n\nChoose the values in the order they are displayed.", ["1 A 1 2 B 2", "A 1 A B 2 B", "A 1 B 2 A B", "A A 1 B B 2"], 1],
  ["What is displayed by the following program?\n\nPROCEDURE first(x)\n{\n  DISPLAY(x)\n  DISPLAY(\"go\")\n}\nPROCEDURE second(a, b)\n{\n  first(b)\n  DISPLAY(a)\n}\nsecond(\"red\", \"blue\")\n\nChoose the values in the order they are displayed.", ["red blue go", "blue red go", "blue go red", "red go blue"], 2],
  ["What is displayed by the following program?\n\nPROCEDURE test(a, b)\n{\n  DISPLAY(a)\n  RETURN(b)\n  DISPLAY(a + b)\n}\nDISPLAY(test(3, 7))\n\nChoose the values in the order they are displayed.", ["3 7", "3 10 7", "7", "3 7 10"], 0],
  ["What is displayed by the following program?\n\nPROCEDURE calc(n)\n{\n  result ← n * 2\n  RETURN(result)\n}\ncalc(5)\nDISPLAY(calc(3))\n\nChoose the values in the order they are displayed.", ["10 6", "5 6", "10", "6"], 3],

  // Procedural abstraction
  ["Which of the following is a benefit of procedural abstraction?", ["It always makes a program run faster.", "It removes the need to document code.", "It reduces duplicated code by placing repeated steps in one procedure.", "It allows a programmer to use another person's code without giving credit."], 2],
  ["The same 10 lines of code appear in five places in a program. Which is the best way to improve the program?", ["Delete four of the copies.", "Put the code in one procedure and call it five times.", "Create five separate procedures, each containing the 10 lines.", "Shorten the variable names in the copies."], 1],
  ["A programmer calls a procedure written by another programmer without looking at how it works inside. Which best describes this?", ["The programmer is changing the procedure's internal workings.", "The programmer is copying the code to avoid using a procedure.", "The programmer is using data abstraction by creating a list.", "The programmer is using procedural abstraction by knowing what the procedure does without knowing how it does it."], 3],
  ["A program uses separate variables name1, name2, name3, name4 and name5 to store five student names. Replacing them with one list called names is an example of what?", ["Managing complexity by treating many values as one structure", "Making the program run faster", "Shortening the variable names", "Removing the need for documentation"], 0],

  // Generalizing procedures
  ["Consider the following two procedures.\n\nPROCEDURE doubleIt(n)\n{\n  RETURN(n * 2)\n}\nPROCEDURE tripleIt(n)\n{\n  RETURN(n * 3)\n}\n\nWhich of the following is a generalization of both procedures?", ["multiply(n) returns n * 6", "add(n, k) returns n + k", "multiply(n, k) returns n * k", "multiply(k) returns k * 2"], 2],
  ["The following procedure returns the sum of the numbers from 1 to 5.\n\nPROCEDURE sumToFive()\n{\n  total ← 0\n  count ← 1\n  REPEAT UNTIL (count > 5)\n  {\n    total ← total + count\n    count ← count + 1\n  }\n  RETURN(total)\n}\n\nWhich change generalizes it to return the sum of the numbers from 1 to any value max?", ["Add a parameter max and change the condition to max > 5", "Add a parameter max and change the condition to count > max", "Change the condition to total > 5", "Add a parameter max and change count ← 1 to count ← max"], 1],
  ["A procedure should keep asking for input until the value x is between min and max, including min and max.\n\nPROCEDURE getRange(min, max)\n{\n  x ← INPUT()\n  REPEAT UNTIL (<MISSING CONDITION>)\n  {\n    x ← INPUT()\n  }\n  RETURN(x)\n}\n\nWhich of the following can replace <MISSING CONDITION>?", ["x ≥ min OR x ≤ max", "x ≤ min AND x ≥ max", "x = min AND x = max", "x ≥ min AND x ≤ max"], 3],

  // Using existing procedures and libraries
  ["Max(a, b) returns the larger of two numbers. Min(a, b) returns the smaller of two numbers.\n\nWhat is the value of the following expression?\n\nMax(Min(8, 6), Max(2, 3))", ["6", "8", "3", "2"], 0],
  ["A teacher drops the lowest score and then finds the average of the remaining scores. The library has Sum(list), which returns the total of a list, Min(list), which returns the smallest value, and LENGTH(list), which returns the number of items.\n\nWhich expression correctly calculates the average of the scores list after the lowest score is dropped?", ["(Sum(scores) - Min(scores)) / LENGTH(scores)", "Sum(scores) / (LENGTH(scores) - 1)", "(Sum(scores) - Min(scores)) / (LENGTH(scores) - 1)", "Sum(scores) - Min(scores) / LENGTH(scores)"], 2],
  ["substring(str, start, end) returns the characters from position start to position end, counting from 1. concat(str1, str2) joins two strings.\n\ns ← \"computer\"\nconcat(substring(s, 1, 3), substring(s, 6, 8))\n\nWhat is the result of the code above?", ["comuter", "comter", "computer", "comper"], 1],

  // Debugging procedures
  ["Consider the following procedure.\n\nPROCEDURE check(answer)\n{\n  IF (answer = \"yes\" AND answer = \"no\")\n  {\n    RETURN(\"invalid\")\n  }\n  RETURN(\"valid\")\n}\n\nThe programmer wants this procedure to sometimes return \"invalid\", but it always returns \"valid\". Why?", ["A variable cannot equal two different values at the same time, so the condition is always false.", "A RETURN statement cannot be used inside an IF statement.", "The procedure needs a second parameter.", "The AND should be replaced with NOT."], 0],
  ["The following procedure should return true if n is a positive number, and false otherwise.\n\nPROCEDURE isPositive(n)\n{\n  IF (n > 0)\n  {\n    RETURN(false)\n  }\n  RETURN(true)\n}\n\nWhich change fixes the procedure?", ["Change n > 0 to n < 0", "Remove the second RETURN statement", "Change n > 0 to n ≥ 0", "Swap true and false in the two RETURN statements"], 3],
  ["The procedure below should return \"minor\" for ageGroup(10), but it returns \"adult\".\n\nPROCEDURE ageGroup(age)\n{\n  result ← \"adult\"\n  IF (age ≥ 65)\n  {\n    result ← \"senior\"\n  }\n  RETURN(result)\n  IF (age < 18)\n  {\n    result ← \"minor\"\n  }\n  RETURN(result)\n}\n\nWhat is the problem?", ["The variable result is never set to \"adult\".", "The condition age < 18 should be age > 18.", "The first RETURN statement ends the procedure before the age < 18 check runs.", "The condition age ≥ 65 should be age ≤ 65."], 2],
  ["Consider the following procedure.\n\nPROCEDURE mystery(number)\n{\n  REPEAT UNTIL (number ≤ 0)\n  {\n    number ← number - 2\n  }\n  RETURN(number = 0)\n}\n\nFor which value of number does mystery return true?", ["7", "4", "9", "5"], 1],

  // Bonus
  ["BONUS 1: A robot starts in the center of a 5 × 5 grid (Row 3, Column 3) facing up. Rows are numbered from the top and columns from the left. The robot runs the following code.\n\nPROCEDURE turnStep()\n{\n  ROTATE_RIGHT()\n  MOVE_FORWARD()\n}\nturnStep()\nturnStep()\nturnStep()\n\nWhere is the robot after the code runs?", ["Row 4, Column 3, facing left", "Row 4, Column 4, facing down", "Row 2, Column 3, facing left", "Row 3, Column 2, facing down"], 0, "bonus1_robot_question.png"],
  ["BONUS 2: DrawLine(x1, y1, x2, y2) draws a line segment from (x1, y1) to (x2, y2). Consider the following code.\n\nstartX ← 2\nstartY ← 6\nendX ← 8\nendY ← 8\nREPEAT 4 TIMES\n{\n  endY ← endY - 2\n  DrawLine(startX, startY, endX, endY)\n}\n\nWhich are the end points of the four lines, in the order they are drawn?", ["(8, 8), (8, 6), (8, 4), (8, 2)", "(8, 8), (8, 8), (8, 8), (8, 8)", "(8, 6), (8, 4), (8, 2), (8, 0)", "(2, 6), (2, 4), (2, 2), (2, 0)"], 2, "bonus2_drawline_question.png"]
]
  },

  12: {
    title: "AP CSP Final Exam: Procedures and Procedural Abstraction",
    graded: 18,
    questions: [
  // Tracing procedure calls, DISPLAY and RETURN
  ["What is displayed by the following program?\n\nPROCEDURE showPair(word, n)\n{\n  DISPLAY(word)\n  DISPLAY(n)\n  DISPLAY(word)\n}\nshowPair(\"A\", 1)\nshowPair(\"B\", 2)\n\nChoose the values in the order they are displayed.", ["1 A 1 2 B 2", "A 1 A B 2 B", "A 1 B 2 A B", "A A 1 B B 2"], 1],
  ["What is displayed by the following program?\n\nPROCEDURE first(x)\n{\n  DISPLAY(x)\n  DISPLAY(\"go\")\n}\nPROCEDURE second(a, b)\n{\n  first(b)\n  DISPLAY(a)\n}\nsecond(\"red\", \"blue\")\n\nChoose the values in the order they are displayed.", ["red blue go", "blue red go", "blue go red", "red go blue"], 2],
  ["What is displayed by the following program?\n\nPROCEDURE test(a, b)\n{\n  DISPLAY(a)\n  RETURN(b)\n  DISPLAY(a + b)\n}\nDISPLAY(test(3, 7))\n\nChoose the values in the order they are displayed.", ["3 7", "3 10 7", "7", "3 7 10"], 0],
  ["What is displayed by the following program?\n\nPROCEDURE calc(n)\n{\n  result ← n * 2\n  RETURN(result)\n}\ncalc(5)\nDISPLAY(calc(3))\n\nChoose the values in the order they are displayed.", ["10 6", "5 6", "10", "6"], 3],

  // Procedural abstraction
  ["Which of the following is a benefit of procedural abstraction?", ["It always makes a program run faster.", "It removes the need to document code.", "It reduces duplicated code by placing repeated steps in one procedure.", "It allows a programmer to use another person's code without giving credit."], 2],
  ["The same 10 lines of code appear in five places in a program. Which is the best way to improve the program?", ["Delete four of the copies.", "Put the code in one procedure and call it five times.", "Create five separate procedures, each containing the 10 lines.", "Shorten the variable names in the copies."], 1],
  ["A programmer calls a procedure written by another programmer without looking at how it works inside. Which best describes this?", ["The programmer is changing the procedure's internal workings.", "The programmer is copying the code to avoid using a procedure.", "The programmer is using data abstraction by creating a list.", "The programmer is using procedural abstraction by knowing what the procedure does without knowing how it does it."], 3],
  ["A program uses separate variables name1, name2, name3, name4 and name5 to store five student names. Replacing them with one list called names is an example of what?", ["Managing complexity by treating many values as one structure", "Making the program run faster", "Shortening the variable names", "Removing the need for documentation"], 0],

  // Generalizing procedures
  ["Consider the following two procedures.\n\nPROCEDURE doubleIt(n)\n{\n  RETURN(n * 2)\n}\nPROCEDURE tripleIt(n)\n{\n  RETURN(n * 3)\n}\n\nWhich of the following is a generalization of both procedures?", ["multiply(n) returns n * 6", "add(n, k) returns n + k", "multiply(n, k) returns n * k", "multiply(k) returns k * 2"], 2],
  ["The following procedure returns the sum of the numbers from 1 to 5.\n\nPROCEDURE sumToFive()\n{\n  total ← 0\n  count ← 1\n  REPEAT UNTIL (count > 5)\n  {\n    total ← total + count\n    count ← count + 1\n  }\n  RETURN(total)\n}\n\nWhich change generalizes it to return the sum of the numbers from 1 to any value max?", ["Add a parameter max and change the condition to max > 5", "Add a parameter max and change the condition to count > max", "Change the condition to total > 5", "Add a parameter max and change count ← 1 to count ← max"], 1],
  ["A procedure should keep asking for input until the value x is between min and max, including min and max.\n\nPROCEDURE getRange(min, max)\n{\n  x ← INPUT()\n  REPEAT UNTIL (<MISSING CONDITION>)\n  {\n    x ← INPUT()\n  }\n  RETURN(x)\n}\n\nWhich of the following can replace <MISSING CONDITION>?", ["x ≥ min OR x ≤ max", "x ≤ min AND x ≥ max", "x = min AND x = max", "x ≥ min AND x ≤ max"], 3],

  // Using existing procedures and libraries
  ["Max(a, b) returns the larger of two numbers. Min(a, b) returns the smaller of two numbers.\n\nWhat is the value of the following expression?\n\nMax(Min(8, 6), Max(2, 3))", ["6", "8", "3", "2"], 0],
  ["A teacher drops the lowest score and then finds the average of the remaining scores. The library has Sum(list), which returns the total of a list, Min(list), which returns the smallest value, and LENGTH(list), which returns the number of items.\n\nWhich expression correctly calculates the average of the scores list after the lowest score is dropped?", ["(Sum(scores) - Min(scores)) / LENGTH(scores)", "Sum(scores) / (LENGTH(scores) - 1)", "(Sum(scores) - Min(scores)) / (LENGTH(scores) - 1)", "Sum(scores) - Min(scores) / LENGTH(scores)"], 2],
  ["substring(str, start, end) returns the characters from position start to position end, counting from 1. concat(str1, str2) joins two strings.\n\ns ← \"computer\"\nconcat(substring(s, 1, 3), substring(s, 6, 8))\n\nWhat is the result of the code above?", ["comuter", "comter", "computer", "comper"], 1],

  // Debugging procedures
  ["Consider the following procedure.\n\nPROCEDURE check(answer)\n{\n  IF (answer = \"yes\" AND answer = \"no\")\n  {\n    RETURN(\"invalid\")\n  }\n  RETURN(\"valid\")\n}\n\nThe programmer wants this procedure to sometimes return \"invalid\", but it always returns \"valid\". Why?", ["A variable cannot equal two different values at the same time, so the condition is always false.", "A RETURN statement cannot be used inside an IF statement.", "The procedure needs a second parameter.", "The AND should be replaced with NOT."], 0],
  ["The following procedure should return true if n is a positive number, and false otherwise.\n\nPROCEDURE isPositive(n)\n{\n  IF (n > 0)\n  {\n    RETURN(false)\n  }\n  RETURN(true)\n}\n\nWhich change fixes the procedure?", ["Change n > 0 to n < 0", "Remove the second RETURN statement", "Change n > 0 to n ≥ 0", "Swap true and false in the two RETURN statements"], 3],
  ["The procedure below should return \"minor\" for ageGroup(10), but it returns \"adult\".\n\nPROCEDURE ageGroup(age)\n{\n  result ← \"adult\"\n  IF (age ≥ 65)\n  {\n    result ← \"senior\"\n  }\n  RETURN(result)\n  IF (age < 18)\n  {\n    result ← \"minor\"\n  }\n  RETURN(result)\n}\n\nWhat is the problem?", ["The variable result is never set to \"adult\".", "The condition age < 18 should be age > 18.", "The first RETURN statement ends the procedure before the age < 18 check runs.", "The condition age ≥ 65 should be age ≤ 65."], 2],
  ["Consider the following procedure.\n\nPROCEDURE mystery(number)\n{\n  REPEAT UNTIL (number ≤ 0)\n  {\n    number ← number - 2\n  }\n  RETURN(number = 0)\n}\n\nFor which value of number does mystery return true?", ["7", "4", "9", "5"], 1],

  // Bonus
  ["BONUS 1: A robot starts in the center of a 5 × 5 grid (Row 3, Column 3) facing up. Rows are numbered from the top and columns from the left. The robot runs the following code.\n\nPROCEDURE turnStep()\n{\n  ROTATE_RIGHT()\n  MOVE_FORWARD()\n}\nturnStep()\nturnStep()\nturnStep()\n\nWhere is the robot after the code runs?", ["Row 4, Column 3, facing left", "Row 4, Column 4, facing down", "Row 2, Column 3, facing left", "Row 3, Column 2, facing down"], 0, "bonus1_robot_question.png"],
  ["BONUS 2: DrawLine(x1, y1, x2, y2) draws a line segment from (x1, y1) to (x2, y2). Consider the following code.\n\nstartX ← 2\nstartY ← 6\nendX ← 8\nendY ← 8\nREPEAT 4 TIMES\n{\n  endY ← endY - 2\n  DrawLine(startX, startY, endX, endY)\n}\n\nWhich are the end points of the four lines, in the order they are drawn?", ["(8, 8), (8, 6), (8, 4), (8, 2)", "(8, 8), (8, 8), (8, 8), (8, 8)", "(8, 6), (8, 4), (8, 2), (8, 0)", "(2, 6), (2, 4), (2, 2), (2, 0)"], 2, "bonus2_drawline_question.png"]
]
  }


};
