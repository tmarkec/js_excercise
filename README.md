# 🐞 JavaScript Bug Hunt #1 – Counter App

## 📖 Overview


In this challenge, you'll step into the role of a software developer. Instead of building an application from scratch, you'll receive a project that **looks complete**, but contains several bugs.

Your job is to investigate the code, identify the issues, and fix them until the application works as expected.

---

## 🎯 Learning Objectives

By completing this challenge, you will practice:

- Selecting HTML elements using `getElementById()`
- Working with variables
- Updating the DOM
- Creating and calling functions
- Using event listeners
- Reading JavaScript error messages
- Debugging code using Chrome DevTools

---

## 📝 Bug Report

**Application:** Counter App v1.0

### Reported Issues

The QA team has reported the following problems:

- The **+** button does not increase the counter correctly.
- The **−** button does not behave as expected.
- The **Reset** button does not reset the counter.
- The application may display incorrect values.

Your mission is to investigate these issues and fix the application.

---

## ✅ Expected Behaviour

Once all bugs have been fixed:

- Clicking **+** increases the counter by **1**.
- Clicking **−** decreases the counter by **1**.
- The counter **cannot go below 0**.
- Clicking **Reset** sets the counter back to **0**.
- No JavaScript errors appear in the browser console.

---

## 🚀 Getting Started

## 🚀 Getting Started

Choose **one** of the following options to get your own copy of the project.

---

# Option 1: Fork the Repository (Recommended)

A fork creates a copy of this repository under your own GitHub account.

### Steps:

1. Click the **Fork** button in the top-right corner of this GitHub repository.

2. Choose your GitHub account as the owner.

3. Wait for GitHub to create your copy.

4. Open your forked repository.

5. Click the green **Code** button.

6. Select **Codespaces**.

7. Click **Create codespace on main**.

8. Wait for GitHub Codespaces to open.

9. Start working on your own version of the project.

---


1. Open the project in **GitHub Codespaces** or **VS Code**.
2. Launch the application using **Live Server**.
3. Open your browser's **Developer Tools** (`F12`).
4. Select the **Console** tab.
5. Start testing the application.
6. Fix one bug at a time.

---

## 💡 Debugging Tips

### Read the Console

If something isn't working, the browser usually tells you why.

Look for errors such as:

- `ReferenceError`
- `TypeError`
- `SyntaxError`

The error message usually includes the file name and line number.

---

### Use `console.log()`

Printing variables is one of the easiest ways to understand what's happening.

Example:

```javascript
console.log(counter);
```

You can also print messages:

```javascript
console.log("Increase button clicked");
```

---

### Test Frequently

After fixing a bug:

- Save your file.
- Refresh the page.
- Test the feature again.

Small, frequent tests make debugging much easier.

---

### Fix One Problem at a Time

Some bugs hide other bugs.

After fixing one issue, test the application again before moving on.

---

## 📋 Rules

- ✅ Fix the existing code.
- ✅ Keep the application structure the same.
- ✅ Test your changes.
- ❌ Do not rewrite the entire application.
- ❌ Do not remove features to make the errors disappear.

---

## 🌟 Bonus Challenge

Once you've fixed every bug, try adding one of these features:

- Increase by **5**
- Decrease by **5**
- Disable the **−** button when the counter is **0**
- Change the counter colour when it reaches **10**
- Display a message when the counter reaches **20**

---

## 🎉 Success Criteria

You have completed this challenge when:

- ✅ The counter increases correctly.
- ✅ The counter decreases correctly.
- ✅ Reset works.
- ✅ The counter never becomes negative.
- ✅ No errors appear in the browser console.

Good luck, and happy debugging! 🐞
