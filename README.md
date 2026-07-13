# To-Do List Application
---
link: [click here to view the live demo](https://to-do-list-azure-beta-66.vercel.app/)

A simple yet functional task management application built with vanilla HTML, CSS, and JavaScript. Organize your daily tasks with ease and never lose track of what needs to be done.

##  Features

- **Add Tasks**: Quickly add new tasks with a clean, intuitive interface
- **Delete Tasks**: Remove completed or unwanted tasks with a single click
- **Persistent Storage**: All your tasks are automatically saved to local storage, so they persist even after closing the browser
- **Duplicate Prevention**: The app prevents duplicate tasks from being added
- **Responsive Design**: Enjoy a seamless experience across all devices, from small phones to tablets and desktops
- **Capitalized Display**: Task names are automatically capitalized for consistent presentation

##  How to Use

1. **Enter a Task**: Type your task name in the input field
2. **Add to List**: Click the "Add ToDo" button or press Enter
3. **View Your Tasks**: All tasks appear in the list below the input field
4. **Delete a Task**: Click the "Delete" button next to any task to remove it
5. **Data Persists**: Your tasks are saved automatically and will reappear when you revisit the page

##  Technologies Used

- **HTML5**: Semantic markup for structure
- **CSS3**: Modern styling with flexbox and media queries for responsiveness
- **JavaScript (Vanilla)**: No frameworks—pure JavaScript for DOM manipulation and local storage management

## 📁 Project Structure

```
To-Do-List/
├── index.html           # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css    # Styling and responsive design
│   └── js/
│       └── script.js    # JavaScript logic and functionality
└── README.md            # Project documentation
```

##  Design Highlights

- **Dark Theme**: Eye-friendly black background with white text
- **Elegant Typography**: Serif font family (Cambria, Georgia) for a professional look
- **Interactive Buttons**: Orange accent color (#c97828) with hover effects
- **Mobile-First Approach**: Optimized layouts for small phones (314px), larger phones (600px), and desktop screens

##  Browser Compatibility

This application works in all modern browsers that support:
- ES6 JavaScript
- Local Storage API
- CSS3 Flexbox

##  Getting Started

1. Download or clone this repository
2. Open `index.html` in your web browser
3. Start managing your tasks!

No installation, dependencies, or build tools required—just open and use.

##  Key Features Explained

### Local Storage Integration
Your tasks are stored in the browser's local storage using the key `"ToDoList"`. This means:
- Tasks persist across browser sessions
- No backend server is required
- Data is stored locally on your device

### Smart Task Handling
- Empty tasks are not added
- Duplicate tasks are automatically filtered out
- Tasks are trimmed of extra whitespace

### Event Handling
- Add tasks by clicking the button or typing in the input field
- Delete tasks by clicking the delete button next to each task
- All interactions are handled with efficient event listeners

##  Notes

- Tasks are stored as strings in local storage
- The maximum number of tasks is limited only by your browser's local storage capacity
- Clearing your browser's local storage will erase all saved tasks

## 🤝 Contributing

Feel free to fork this project, make improvements, and submit pull requests. Some ideas for enhancement:
- Edit existing tasks
- Mark tasks as completed with a checkbox
- Categorize tasks by priority or category
- Add a due date feature
- Implement task filtering and sorting

## 📄 License

This project is open-source and available for personal and educational use.

---

**Enjoy organizing your tasks! 🎯**
