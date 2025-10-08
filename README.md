# 🎓 Student Performance Tracker

A simple browser-based student performance management system designed for teachers to **add**, **view**, **search**, and **delete** student records, with data persistence using **LocalStorage**.

---
## 🖼️ Screenshots


```md
![Add Student Form]("https://github.com/user-attachments/assets/b8b62c54-cbce-476f-bc85-cfc5de2b7a89")
![Student Table]("https://github.com/user-attachments/assets/14b9887f-d4a5-4465-beda-453e580a5446")



## 📌 Project Objective

The **Student Performance Tracker** is a web application built with **HTML**, **CSS**, and **JavaScript**. It allows teachers to easily manage their classroom records in a visual and user-friendly interface. The goal is to help teachers track student performance based on three subject scores and categorize their performance accordingly.

---

## 🚀 Features

### 📝 1. Add Student Records
- Teachers can enter:
  - **Name**
  - **Age**
  - **Class** (only `ss1`, `ss2`, or `ss3` allowed)
  - **Image URL** (optional, defaults to a placeholder image)
  - **Three subject scores** (0 - 100)
- Validation ensures that:
  - All fields are filled
  - Scores are within 0 to 100
  - Class is valid

### 📊 2. View Student Table
- After submitting the form, student details are displayed in a table.
- Each row shows:
  - Profile image (50x50)
  - Name
  - Class
  - Average score
  - Performance category
  - Delete button

### 🧠 3. Performance Categorization
- Based on the average of the three subject scores:
  - **Excellent**: 75 - 100 _(Green)_
  - **Good**: 50 - 74 _(Yellow)_
  - **Needs Help**: 0 - 49 _(Red)_

### 🔍 4. Live Search
- A real-time search bar filters student names as you type.

### ❌ 5. Delete Student
- Each student row includes a delete icon.
- Deleting a student removes them from both the table and `localStorage`.

### 💾 6. Data Persistence with LocalStorage
- All student data is saved in the browser using `localStorage`.
- Refreshing the page retains all added student records.

---

## 🛠️ Technologies Used

- **HTML** – Structure of the web page.
- **CSS** – Styling, layout, and responsive design.
- **JavaScript** – DOM manipulation, data handling, and `localStorage`.

---

## 📂 Project Structure

student-tracker/
├── index.html # Main HTML page
├── style.css # Styling for the layout and color-coded performance
├── app.js # All JavaScript logic (form handling, DOM updates, localStorage)
└── README.md # Documentation (this file)


---

## 💡 How It Works

### 1. **Form Submission**
- On submitting the form, input data is validated.
- Average score is calculated.
- Performance category is determined.
- Student data is saved in `localStorage`.
- Table is dynamically updated with the new entry.

### 2. **LocalStorage Use**
- All student data is saved in `localStorage` under the key `studentInfo`.
- On page load, the data is read and used to re-populate the table.

### 3. **Live Search**
- As you type in the search input, rows are filtered based on name.

### 4. **Delete Function**
- Clicking the trash icon deletes the student entry from both the UI and `localStorage`.

---

## 🧪 Testing the Application

To confirm full functionality:
1. Add at least five students with various scores.
2. Use the **search bar** to filter by student names.
3. **Delete** one student and ensure they are removed.
4. **Refresh** the page and confirm that the remaining students are still visible.

---

