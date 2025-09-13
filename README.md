# 🔄 Palindrome Checker App

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Design-38B2AC?style=for-the-badge&logo=css3&logoColor=white)

A smart palindrome detection application that checks if words or phrases read the same forwards and backwards. Features intelligent text processing that ignores punctuation, case, and spacing for accurate palindrome validation.

## 📸 Screenshots

<div align="center">
  <img src="screenshot/palindrome-checker-app-shibam.png" alt="Palindrome Checker App" width="800">
  <p><em>Clean and intuitive palindrome checker with real-time validation</em></p>
</div>

## ✨ Live Demo

🌐 **[View Palindrome Checker App](https://palindrome-checker-app-shibam.vercel.app)**

## 🚀 Key Features

- **🔍 Smart Detection**: Ignores punctuation, case, and spacing for accurate results
- **⚡ Real-time Validation**: Instant feedback as you type
- **📱 Responsive Design**: Perfect experience on all devices
- **🎨 Modern UI**: Clean, intuitive interface with smooth animations
- **✅ Visual Feedback**: Clear success and error states
- **🔤 Text Processing**: Advanced string manipulation and normalization
- **⌨️ Keyboard Support**: Enter key support for quick checking

## 🎨 Design Features

### User Interface
- **Minimalist Design**: Clean, focused interface without distractions
- **Visual Feedback**: Color-coded results (green for palindromes, red for non-palindromes)
- **Smooth Animations**: Subtle transitions and hover effects
- **Typography**: Readable fonts with proper spacing and hierarchy

### User Experience
- **Instant Results**: Real-time palindrome checking
- **Clear Instructions**: Helpful text explaining palindrome rules
- **Error Prevention**: Input validation and user guidance
- **Accessibility**: Screen reader friendly with proper ARIA labels

## 📱 Core Functionality

1. **📝 Text Input** - Enter any word, phrase, or sentence
2. **🔍 Check Button** - Validate if the input is a palindrome
3. **✅ Result Display** - Clear visual indication of palindrome status
4. **🧹 Text Processing** - Automatic normalization (removes punctuation, spaces, converts to lowercase)
5. **📖 Help Text** - Educational information about palindromes

## 🛠️ Tech Stack

- **⚡ Frontend**: HTML5, CSS3, Vanilla JavaScript
- **🎨 Styling**: CSS Flexbox, Modern UI components, CSS animations
- **📱 Responsive**: Mobile-first responsive design
- **🔤 Text Processing**: Advanced string manipulation algorithms
- **♿ Accessibility**: WCAG compliant with proper semantic HTML

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/palindrome-checker-app.git
   cd palindrome-checker-app-shibam
   ```

2. **Open the application**
   ```bash
   # Option 1: Open directly in browser
   open index.html
   
   # Option 2: Use a local server (recommended)
   python -m http.server 8000
   # or
   npx serve .
   ```

3. **Start checking palindromes**
   - Enter any text in the input field
   - Click "Check" or press Enter
   - View the result with visual feedback

## 📁 Project Structure

```
palindrome-checker-app-shibam/
├── 📄 index.html              # Main HTML structure
├── 🎨 styles.css              # Styling and responsive design
├── ⚡ script.js               # Palindrome checking logic
├── 📸 screenshot/             # Application screenshots
├── 📖 README.md               # Project documentation
├── 📜 LICENSE                 # MIT License
└── 🚫 .gitignore              # Git ignore rules
```

## 🛠️ Technologies Used

<table>
<tr>
<td align="center"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" width="40" height="40"/><br><b>HTML5</b></td>
<td align="center"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" width="40" height="40"/><br><b>CSS3</b></td>
<td align="center"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" width="40" height="40"/><br><b>JavaScript</b></td>
<td align="center"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" width="40" height="40"/><br><b>Git</b></td>
</tr>
</table>

## 🎯 Algorithm Features

### Text Processing Pipeline
1. **Input Sanitization**: Remove all non-alphanumeric characters
2. **Case Normalization**: Convert to lowercase for comparison
3. **Palindrome Check**: Compare string with its reverse
4. **Result Display**: Show formatted result with original text

### Supported Text Types
- **Single Words**: "racecar", "level", "madam"
- **Phrases**: "A man a plan a canal Panama"
- **Sentences**: "Was it a car or a cat I saw?"
- **Numbers**: "12321", "1001"
- **Mixed Content**: Text with punctuation and spaces

## 🧮 Usage Examples

### Example 1: Simple Word
- **Input**: "racecar"
- **Result**: ✅ "racecar" is a palindrome
- **Explanation**: Reads the same forwards and backwards

### Example 2: Phrase with Spaces
- **Input**: "A man a plan a canal Panama"
- **Result**: ✅ "A man a plan a canal Panama" is a palindrome
- **Explanation**: Ignores spaces and case differences

### Example 3: Non-Palindrome
- **Input**: "hello world"
- **Result**: ❌ "hello world" is not a palindrome
- **Explanation**: Does not read the same backwards

### Example 4: With Punctuation
- **Input**: "race a car"
- **Result**: ❌ "race a car" is not a palindrome
- **Explanation**: After processing becomes "raceacar"

## 🌐 Deployment

### 🚀 Quick Deploy Options

1. **GitHub Pages**
   - Push to GitHub repository
   - Enable GitHub Pages in repository settings
   - Access via `https://username.github.io/repository-name`

2. **Netlify**
   - Drag and drop project folder to Netlify
   - Get instant live URL with HTTPS

3. **Vercel**
   - Import GitHub repository
   - Zero-configuration deployment

## 📊 Performance Features

- **Lightweight**: Minimal code footprint for fast loading
- **Efficient Algorithm**: O(n) time complexity for palindrome checking
- **No Dependencies**: Pure vanilla JavaScript for maximum compatibility
- **Optimized DOM**: Minimal DOM manipulation for smooth performance

## 🔧 Available Scripts

```bash
# Development
python -m http.server 8000    # Start local development server
npx serve .                   # Alternative local server

# Testing
# Open browser console to test palindrome function directly
# Test with various inputs including edge cases
```

## 🧪 Testing Examples

Try these test cases:
- **Palindromes**: "racecar", "A man a plan a canal Panama", "race a car", "0_0 (: /-\ :) 0-0"
- **Non-palindromes**: "hello", "world", "not a palindrome"
- **Edge cases**: "", "a", "12321", "12345"
- **Special characters**: "A man, a plan, a canal: Panama!"

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading structure and form labels
- **Keyboard Navigation**: Full keyboard support with Enter key
- **Screen Reader Support**: ARIA labels and descriptive text
- **High Contrast**: Clear visual distinction between elements
- **Focus Management**: Visible focus indicators

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-username/palindrome-checker-app/issues).

## 📞 Contact

**Shibam Banerjee**
- Email: Connect-With-Shibam@outlook.com
- Phone: +91 62902-18960
- LinkedIn: [linkedin.com/in/shibam-webdev](https://linkedin.com/in/shibam-webdev)
- GitHub: [github.com/Shibam-Code-Pro](https://github.com/Shibam-Code-Pro)

## 🙏 Acknowledgments

- [freeCodeCamp](https://www.freecodecamp.org/) for algorithm challenges and inspiration
- [MDN Web Docs](https://developer.mozilla.org/) for comprehensive JavaScript documentation
- [Regular Expressions](https://regexr.com/) for text processing techniques

---

⭐ **If you found this project helpful, please give it a star!** ⭐
