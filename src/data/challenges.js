export const challenges = [
  // Level 1: HTML Basics
  {
    id: 1,
    level: 1,
    title: "Create a Heading and Paragraph",
    description: "Learn the basics of HTML by creating a heading and paragraph.",
    objectives: ["HTML Structure", "Text Elements"],
    instructions: [
      "Create an <h1> heading with the text 'Welcome to CodeQuest'",
      "Create a <p> paragraph with the text 'Let's learn web development!'"
    ],
    starterCode: {
      html: '<!-- Write your HTML here -->\n',
      css: '',
      js: ''
    },
    primaryLanguage: 'html',
    hints: [
      "Use <h1> tags for the heading",
      "Use <p> tags for the paragraph",
      "Make sure to close all tags properly"
    ],
    validation: {
      type: 'dom',
      checks: [
        { selector: 'h1', text: 'Welcome to CodeQuest' },
        { selector: 'p', text: "Let's learn web development!" }
      ]
    },
    solutionCode: {
      html: '<h1>Welcome to CodeQuest</h1>\n<p>Let\'s learn web development!</p>',
      css: '',
      js: ''
    }
  },
  {
    id: 2,
    level: 1,
    title: "Build a Simple List",
    description: "Create an unordered list of your favorite foods.",
    objectives: ["Lists", "List Items"],
    instructions: [
      "Create an <ul> (unordered list)",
      "Add at least 3 <li> items inside the list",
      "Each item should be a food name"
    ],
    starterCode: {
      html: '<!-- Create your list here -->\n',
      css: '',
      js: ''
    },
    primaryLanguage: 'html',
    hints: [
      "Use <ul> for unordered list",
      "Each list item goes inside <li> tags",
      "You need at least 3 items"
    ],
    validation: {
      type: 'dom',
      checks: [
        { selector: 'ul', exists: true },
        { selector: 'li', minCount: 3 }
      ]
    },
    solutionCode: {
      html: '<ul>\n  <li>Pizza</li>\n  <li>Sushi</li>\n  <li>Tacos</li>\n</ul>',
      css: '',
      js: ''
    }
  },
  {
    id: 3,
    level: 1,
    title: "Add an Image and Link",
    description: "Learn to embed images and create hyperlinks.",
    objectives: ["Images", "Links", "Attributes"],
    instructions: [
      "Add an <img> tag with src='https://via.placeholder.com/150' and alt='Placeholder'",
      "Add an <a> link with href='https://www.example.com' and text 'Visit Example'"
    ],
    starterCode: {
      html: '<!-- Add your image and link here -->\n',
      css: '',
      js: ''
    },
    primaryLanguage: 'html',
    hints: [
      "Use <img src='...' alt='...'> for images",
      "Use <a href='...'>text</a> for links",
      "Don't forget the alt attribute for accessibility"
    ],
    validation: {
      type: 'dom',
      checks: [
        { selector: 'img', attribute: 'src', exists: true },
        { selector: 'img', attribute: 'alt', exists: true },
        { selector: 'a', attribute: 'href', exists: true }
      ]
    },
    solutionCode: {
      html: '<img src="https://via.placeholder.com/150" alt="Placeholder">\n<a href="https://www.example.com">Visit Example</a>',
      css: '',
      js: ''
    }
  },
  {
    id: 4,
    level: 1,
    title: "Create a Basic Form",
    description: "Build a simple form with an input and button.",
    objectives: ["Forms", "Input Elements", "Buttons"],
    instructions: [
      "Create a <form> element",
      "Add an <input> with type='text' and placeholder='Enter your name'",
      "Add a <button> with text 'Submit'"
    ],
    starterCode: {
      html: '<!-- Build your form here -->\n',
      css: '',
      js: ''
    },
    primaryLanguage: 'html',
    hints: [
      "Forms start with <form> tags",
      "Input needs type and placeholder attributes",
      "Button goes inside the form"
    ],
    validation: {
      type: 'dom',
      checks: [
        { selector: 'form', exists: true },
        { selector: 'input[type="text"]', exists: true },
        { selector: 'button', exists: true }
      ]
    },
    solutionCode: {
      html: '<form>\n  <input type="text" placeholder="Enter your name">\n  <button>Submit</button>\n</form>',
      css: '',
      js: ''
    }
  },

  // Level 2: CSS Styling
  {
    id: 5,
    level: 2,
    title: "Style Text",
    description: "Apply colors, fonts, and sizes to text.",
    objectives: ["CSS Properties", "Text Styling"],
    instructions: [
      "Make the heading color blue",
      "Set the paragraph font-size to 18px",
      "Change the paragraph color to dark gray (#333)"
    ],
    starterCode: {
      html: '<h1>Styled Heading</h1>\n<p>This is a styled paragraph.</p>',
      css: '/* Add your CSS here */\n',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "Use the color property for text color",
      "Use font-size for text size",
      "Target elements using their tag names (h1, p)"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: 'h1', property: 'color', value: 'blue' },
        { selector: 'p', property: 'font-size', value: '18px' },
        { selector: 'p', property: 'color', exists: true }
      ]
    },
    solutionCode: {
      html: '<h1>Styled Heading</h1>\n<p>This is a styled paragraph.</p>',
      css: 'h1 {\n  color: blue;\n}\n\np {\n  font-size: 18px;\n  color: #333;\n}',
      js: ''
    }
  },
  {
    id: 6,
    level: 2,
    title: "Margins and Padding",
    description: "Learn about spacing with margins and padding.",
    objectives: ["Box Model", "Spacing"],
    instructions: [
      "Give the div a padding of 20px",
      "Add a margin of 10px to the div",
      "Set a background-color to lightblue"
    ],
    starterCode: {
      html: '<div class="box">This is a box</div>',
      css: '/* Style the box */\n.box {\n  \n}',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "padding creates space inside the element",
      "margin creates space outside the element",
      "Use class selector .box"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: '.box', property: 'padding', value: '20px' },
        { selector: '.box', property: 'margin', value: '10px' },
        { selector: '.box', property: 'background-color', exists: true }
      ]
    },
    solutionCode: {
      html: '<div class="box">This is a box</div>',
      css: '.box {\n  padding: 20px;\n  margin: 10px;\n  background-color: lightblue;\n}',
      js: ''
    }
  },
  {
    id: 7,
    level: 2,
    title: "Create a Colored Box",
    description: "Style a div with borders and colors.",
    objectives: ["Borders", "Colors", "Dimensions"],
    instructions: [
      "Set width to 200px and height to 200px",
      "Add a 3px solid black border",
      "Set background-color to coral",
      "Add border-radius of 10px"
    ],
    starterCode: {
      html: '<div class="colored-box"></div>',
      css: '.colored-box {\n  /* Your styles here */\n}',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "Use width and height properties",
      "border: 3px solid black;",
      "border-radius makes rounded corners"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: '.colored-box', property: 'width', value: '200px' },
        { selector: '.colored-box', property: 'height', value: '200px' },
        { selector: '.colored-box', property: 'border', exists: true },
        { selector: '.colored-box', property: 'border-radius', value: '10px' }
      ]
    },
    solutionCode: {
      html: '<div class="colored-box"></div>',
      css: '.colored-box {\n  width: 200px;\n  height: 200px;\n  border: 3px solid black;\n  background-color: coral;\n  border-radius: 10px;\n}',
      js: ''
    }
  },
  {
    id: 8,
    level: 2,
    title: "Style Button with Hover",
    description: "Create an interactive button with hover effects.",
    objectives: ["Pseudo-classes", "Transitions", "Interactive Styles"],
    instructions: [
      "Set button background-color to blue",
      "Add white text color and 10px padding",
      "Add border-radius of 5px",
      "Make cursor pointer on hover",
      "Change background to darkblue on hover"
    ],
    starterCode: {
      html: '<button id="myButton">Hover Me!</button>',
      css: '#myButton {\n  /* Button styles */\n}\n\n#myButton:hover {\n  /* Hover styles */\n}',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "Use #myButton for the ID selector",
      "Use :hover pseudo-class for hover effects",
      "cursor: pointer; changes the mouse cursor"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: '#myButton', property: 'background-color', exists: true },
        { selector: '#myButton', property: 'color', value: 'white' },
        { selector: '#myButton', property: 'padding', value: '10px' },
        { selector: '#myButton', property: 'border-radius', value: '5px' }
      ]
    },
    solutionCode: {
      html: '<button id="myButton">Hover Me!</button>',
      css: '#myButton {\n  background-color: blue;\n  color: white;\n  padding: 10px;\n  border-radius: 5px;\n  cursor: pointer;\n}\n\n#myButton:hover {\n  background-color: darkblue;\n}',
      js: ''
    }
  },

  // Level 3: CSS Layout
  {
    id: 9,
    level: 3,
    title: "Center Content with Flexbox",
    description: "Use flexbox to center a div.",
    objectives: ["Flexbox", "Centering", "Layout"],
    instructions: [
      "Set container display to flex",
      "Use justify-content: center",
      "Use align-items: center",
      "Set container height to 300px"
    ],
    starterCode: {
      html: '<div class="container">\n  <div class="box">Centered!</div>\n</div>',
      css: '.container {\n  /* Flexbox centering */\n  background: lightgray;\n}\n\n.box {\n  width: 100px;\n  height: 100px;\n  background: blue;\n  color: white;\n}',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "display: flex; enables flexbox",
      "justify-content centers horizontally",
      "align-items centers vertically"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: '.container', property: 'display', value: 'flex' },
        { selector: '.container', property: 'justify-content', value: 'center' },
        { selector: '.container', property: 'align-items', value: 'center' },
        { selector: '.container', property: 'height', value: '300px' }
      ]
    },
    solutionCode: {
      html: '<div class="container">\n  <div class="box">Centered!</div>\n</div>',
      css: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 300px;\n  background: lightgray;\n}\n\n.box {\n  width: 100px;\n  height: 100px;\n  background: blue;\n  color: white;\n}',
      js: ''
    }
  },
  {
    id: 10,
    level: 3,
    title: "Create a Navigation Bar",
    description: "Build a horizontal navigation menu.",
    objectives: ["Flexbox", "Navigation", "List Styling"],
    instructions: [
      "Set nav display to flex",
      "Remove list-style from ul",
      "Display li items inline with gap of 20px",
      "Add hover effect to links"
    ],
    starterCode: {
      html: '<nav>\n  <ul>\n    <li><a href="#">Home</a></li>\n    <li><a href="#">About</a></li>\n    <li><a href="#">Contact</a></li>\n  </ul>\n</nav>',
      css: 'nav ul {\n  /* Navigation styles */\n}\n\nnav li {\n  \n}\n\nnav a {\n  text-decoration: none;\n  color: black;\n}\n\nnav a:hover {\n  \n}',
      js: ''
    },
    primaryLanguage: 'css',
    hints: [
      "Use display: flex; and gap for spacing",
      "list-style: none; removes bullet points",
      "Add color change on hover"
    ],
    validation: {
      type: 'css',
      checks: [
        { selector: 'nav ul', property: 'display', value: 'flex' },
        { selector: 'nav ul', property: 'list-style', value: 'none' }
      ]
    },
    solutionCode: {
      html: '<nav>\n  <ul>\n    <li><a href="#">Home</a></li>\n    <li><a href="#">About</a></li>\n    <li><a href="#">Contact</a></li>\n  </ul>\n</nav>',
      css: 'nav ul {\n  display: flex;\n  list-style: none;\n  gap: 20px;\n}\n\nnav a {\n  text-decoration: none;\n  color: black;\n}\n\nnav a:hover {\n  color: blue;\n}',
      js: ''
    }
  },

  // Level 4: JavaScript Basics
  {
    id: 11,
    level: 4,
    title: "Display an Alert",
    description: "Show a simple alert message.",
    objectives: ["JavaScript", "alert()", "Functions"],
    instructions: [
      "Use alert() to display 'Hello, CodeQuest!'",
      "The alert should appear when the page loads"
    ],
    starterCode: {
      html: '<h1>JavaScript Alert</h1>',
      css: '',
      js: '// Write your JavaScript here\n'
    },
    primaryLanguage: 'js',
    hints: [
      "Use alert('message');",
      "Place the code directly in the script",
      "The message should say 'Hello, CodeQuest!'"
    ],
    validation: {
      type: 'js',
      checks: [
        { type: 'includes', value: 'alert' },
        { type: 'includes', value: 'Hello, CodeQuest!' }
      ]
    },
    solutionCode: {
      html: '<h1>JavaScript Alert</h1>',
      css: '',
      js: 'alert("Hello, CodeQuest!");'
    }
  },
  {
    id: 12,
    level: 4,
    title: "Change Text on Click",
    description: "Modify text content when a button is clicked.",
    objectives: ["DOM Manipulation", "Event Listeners", "querySelector"],
    instructions: [
      "Get the button element by ID",
      "Add a click event listener",
      "Change the paragraph text to 'Button was clicked!'"
    ],
    starterCode: {
      html: '<p id="text">Original text</p>\n<button id="changeBtn">Click Me</button>',
      css: '',
      js: '// Add your JavaScript here\nconst btn = document.getElementById(\'changeBtn\');\nconst text = document.getElementById(\'text\');\n\n'
    },
    primaryLanguage: 'js',
    hints: [
      "Use addEventListener('click', function)",
      "Use textContent to change text",
      "text.textContent = 'new text';"
    ],
    validation: {
      type: 'js',
      checks: [
        { type: 'includes', value: 'addEventListener' },
        { type: 'includes', value: 'click' },
        { type: 'includes', value: 'textContent' }
      ]
    },
    solutionCode: {
      html: '<p id="text">Original text</p>\n<button id="changeBtn">Click Me</button>',
      css: '',
      js: 'const btn = document.getElementById("changeBtn");\nconst text = document.getElementById("text");\n\nbtn.addEventListener("click", function() {\n  text.textContent = "Button was clicked!";\n});'
    }
  },
  {
    id: 13,
    level: 4,
    title: "Create a Counter",
    description: "Build a simple counter that increments.",
    objectives: ["Variables", "Events", "Number Operations"],
    instructions: [
      "Create a counter variable starting at 0",
      "Increment counter on button click",
      "Display the counter value in the paragraph"
    ],
    starterCode: {
      html: '<p id="counter">0</p>\n<button id="incrementBtn">Increment</button>',
      css: '',
      js: '// Create your counter\nlet count = 0;\nconst counterDisplay = document.getElementById(\'counter\');\nconst btn = document.getElementById(\'incrementBtn\');\n\n'
    },
    primaryLanguage: 'js',
    hints: [
      "Increment with count++",
      "Update display with counterDisplay.textContent = count",
      "Do this inside the click event"
    ],
    validation: {
      type: 'js',
      checks: [
        { type: 'includes', value: 'let count' },
        { type: 'includes', value: 'addEventListener' },
        { type: 'includes', value: '++' }
      ]
    },
    solutionCode: {
      html: '<p id="counter">0</p>\n<button id="incrementBtn">Increment</button>',
      css: '',
      js: 'let count = 0;\nconst counterDisplay = document.getElementById("counter");\nconst btn = document.getElementById("incrementBtn");\n\nbtn.addEventListener("click", function() {\n  count++;\n  counterDisplay.textContent = count;\n});'
    }
  },

  // Level 5: JavaScript Interactivity
  {
    id: 14,
    level: 5,
    title: "Create a Color Changer",
    description: "Change the background color randomly.",
    objectives: ["Random Numbers", "Style Manipulation", "Arrays"],
    instructions: [
      "Create an array of colors",
      "On button click, pick a random color",
      "Change the body background to that color"
    ],
    starterCode: {
      html: '<button id="colorBtn">Change Color</button>',
      css: 'body { transition: background-color 0.3s; }',
      js: '// Create color changer\nconst colors = [\'#FF6B6B\', \'#4ECDC4\', \'#45B7D1\', \'#FFA07A\', \'#98D8C8\'];\n\n'
    },
    primaryLanguage: 'js',
    hints: [
      "Use Math.random() and Math.floor()",
      "Get random index: Math.floor(Math.random() * colors.length)",
      "document.body.style.backgroundColor = colors[index]"
    ],
    validation: {
      type: 'js',
      checks: [
        { type: 'includes', value: 'Math.random' },
        { type: 'includes', value: 'backgroundColor' }
      ]
    },
    solutionCode: {
      html: '<button id="colorBtn">Change Color</button>',
      css: 'body { transition: background-color 0.3s; }',
      js: 'const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8"];\nconst btn = document.getElementById("colorBtn");\n\nbtn.addEventListener("click", function() {\n  const index = Math.floor(Math.random() * colors.length);\n  document.body.style.backgroundColor = colors[index];\n});'
    }
  },
  {
    id: 15,
    level: 5,
    title: "Show/Hide Toggle",
    description: "Toggle visibility of an element.",
    objectives: ["classList", "Toggle", "Visibility"],
    instructions: [
      "Add a click listener to the button",
      "Toggle the 'hidden' class on the content div",
      "The hidden class should have display: none"
    ],
    starterCode: {
      html: '<button id="toggleBtn">Toggle</button>\n<div id="content">This content can be hidden!</div>',
      css: '.hidden { display: none; }',
      js: '// Add toggle functionality\n'
    },
    primaryLanguage: 'js',
    hints: [
      "Use element.classList.toggle('hidden')",
      "Get elements with getElementById",
      "Add event listener to button"
    ],
    validation: {
      type: 'js',
      checks: [
        { type: 'includes', value: 'classList' },
        { type: 'includes', value: 'toggle' }
      ]
    },
    solutionCode: {
      html: '<button id="toggleBtn">Toggle</button>\n<div id="content">This content can be hidden!</div>',
      css: '.hidden { display: none; }',
      js: 'const btn = document.getElementById("toggleBtn");\nconst content = document.getElementById("content");\n\nbtn.addEventListener("click", function() {\n  content.classList.toggle("hidden");\n});'
    }
  }
];
