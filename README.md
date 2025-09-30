# Pro AI Question Solver 🤖

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Structure](https://img.shields.io/badge/Structure-HTML%20%7C%20CSS%20%7C%20JS-blue)](https://developer.mozilla.org/)
[![Powered by](https://img.shields.io/badge/Powered%20By-Google%20Gemini-orange)](https://ai.google.dev/)
[![Status](https://img.shields.io/badge/Status-Active-success.svg)]()

A sleek, modular web application powered by **Google's Gemini 2.5 Flash** for solving academic questions across a wide range of subjects. This tool supports text and image inputs, provides multi-language answers, and renders beautiful, exam-ready solutions with code syntax highlighting and LaTeX math formulas.

This project is organized with best practices, separating structure (HTML), styling (CSS), and logic (JavaScript) for enhanced maintainability and scalability.

---

<!-- 
  RECOMMENDATION: Create a high-quality GIF of the app in action and place it here.
  Showcase the smooth subject scrolling, dark/light mode, the image upload process, and the final rendered result.
  You can use tools like ScreenToGif (Windows) or Kap (macOS) to record it.
-->
![Pro AI Solver Demo](https://i.imgur.com/your-demo-gif-url.gif) 
*A live demonstration of the Pro AI Solver in action.*

## ✨ Features

-   **🧠 Gemini 2.5 Flash Integration:** Utilizes Google's latest, fastest multi-modal model for high-quality text and vision-based analysis.
-   **🖼️ Vision Capabilities:** Upload images of diagrams, handwritten notes, or textbook pages to get answers about visual content.
-   **📚 Multi-Subject Support:** A dynamic, smooth-scrolling horizontal menu with over 20 subjects, from Math and Physics to History and Philosophy.
-   **🌐 Multi-Language Support:** Get answers in 14+ languages, including English, Hindi, Bengali, Tamil, and more.
-   **🎯 Customizable Response Styles:** Tailor the AI's output to be detailed, short, step-by-step, or even formatted as a formal exam answer.
-   **💅 Modern & Professional UI:** A clean, organized interface with a professional color palette, subtle animations, and improved UX.
-   **🌓 Dark & Light Mode:** A sleek theme toggle for comfortable viewing in any lighting condition.
-   **💻 Code & Math Rendering:**
    -   **Syntax Highlighting:** Code blocks are beautifully rendered using `Highlight.js`.
    -   **LaTeX Support:** Mathematical equations are perfectly formatted using `KaTeX`.
-   **📋 Easy Output Handling:** Instantly copy the formatted text or use the print-friendly mode to get a clean, paper-ready version of the solution.
-   **✅ Organized Codebase:** The project is split into separate HTML, CSS, and JavaScript files, following industry best practices.
-   **📱 Fully Responsive:** Works seamlessly on desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

-   **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox), Vanilla JavaScript (ES6+ Class-based structure)
-   **AI Model:** [Google Gemini 2.5 Flash API](https://ai.google.dev/)
-   **Libraries:**
    -   [Marked.js](https://marked.js.org/): For parsing Markdown into HTML.
    -   [Highlight.js](https://highlightjs.org/): For code syntax highlighting.
    -   [KaTeX](https://katex.org/): For fast, beautiful math typesetting.
    -   [Bootstrap Icons](https://icons.getbootstrap.com/): For clean and modern icons.

## 🚀 Getting Started

Setting up this project is straightforward. Follow the steps below to get your own local copy up and running.

### Prerequisites

1.  A modern web browser (Chrome, Firefox, Edge, Safari).
2.  A **Google Gemini API Key**. You can get one for free from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation

**1. Clone the Repository**
```bash
git clone https://github.com/your-username/pro-ai-solver.git
cd pro-ai-solver
```
*Alternatively, you can download the repository as a ZIP file and extract it.*

**2. Configure Your API Key**
Before the application can work, you must add your Gemini API key.

1.  Open the newly created project folder.
2.  Open the `script.js` file in a text editor.
3.  Find the following line:
    ```javascript
    this.apiKey = "YOUR_GEMINI_API_KEY";
    ```
4.  Replace `"YOUR_GEMINI_API_KEY"` with your actual API key from Google AI Studio.
5.  Save the `script.js` file.

**3. Run the Application**
Simply open the `index.html` file in your web browser. That's it!

> **Warning**
> Do not expose your API key publicly. The current setup is for local development only. If you plan to deploy this project, use a backend proxy or serverless function to protect your key.

## 📂 Project Structure

The project is intentionally structured to separate concerns, making it clean and easy to understand.

```
pro-ai-solver/
├── 📄 index.html      # The main HTML file (structure)
├── 🎨 style.css       # All styling rules (presentation)
└── 📜 script.js       # Application logic and API calls (behavior)
```

This separation provides several key benefits:
-   **Maintainability:** It's easier to find and update code when logic, styles, and structure are in their own files.
-   **Readability:** Each file has a clear and distinct purpose.
-   **Scalability:** This structure makes it simpler to add new features or expand the project in the future.

## 💡 How to Use

1.  **Select Language:** Choose your desired answer language from the first dropdown menu.
2.  **Select Response Style:** Choose how you want the AI to format its answer (e.g., Detailed, Step-by-Step).
3.  **Choose Subject:** Use the horizontal scroller (drag with your mouse or swipe on mobile) to select the subject relevant to your question.
4.  **Enter Your Question:**
    -   Type your question in the main text area.
    -   **OR**
    -   Click the "Tap to upload an image" area to upload a picture containing your question.
5.  **Get Solution:** Click the "🚀 Solve Question" button.
6.  **View Result:** The AI's formatted answer will appear at the bottom. You can then use the "Copy" or "Print" buttons as needed.

## 🤝 Contributing

Contributions are welcome! If you have ideas for new features, UI improvements, or bug fixes, please feel free to:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/AmazingFeature`).
3.  Make your changes.
4.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
5.  Push to the branch (`git push origin feature/AmazingFeature`).
6.  Open a Pull Request.

Please open an issue first to discuss what you would like to change.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.

---

> This tool is intended for educational purposes to assist in understanding complex topics. Always verify critical information.
