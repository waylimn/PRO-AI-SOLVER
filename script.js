class AIQuestionSolver {
  constructor() {
    // IMPORTANT: Replace with your actual Gemini API key
    this.apiKey = "YOUR_GEMINI_API_KEY"; 
    
    this.selectedSubject = "math";
    this.selectedLanguage = "";
    this.responseStyle = "detailed";
    this.examType = "short";
    this.uploadedImage = null;

    this.subjects = {
        "math": "🔢 Math", "physics": "⚛️ Physics", "chemistry": "🧪 Chemistry",
        "biology": "🧬 Biology", "english": "🇬🇧 English", "bengali": "🇮🇳 Bengali",
        "hindi": "🇮🇳 Hindi", "sanskrit": "📜 Sanskrit", "urdu": "☪️ Urdu",
        "nepali": "🏔️ Nepali", "history": "🏺 History", "geography": "🌍 Geography",
        "polsc": "🏛️ Political Science", "philosophy": "🤔 Philosophy", "sociology": "👥 Sociology",
        "economics": "💰 Economics", "accountancy": "📊 Accountancy", "business": "🏢 Business Studies",
        "education": "📖 Education", "psychology": "🧠 Psychology", "environment": "🌿 Environment",
        "statistics": "📈 Statistics", "computer": "💻 Computer Science"
    };

    this.subjectContext = this.generateSubjectContext();
    this.languageContext = this.generateLanguageContext();
    this.init();
  }

  init() {
    this.populateSubjects();
    this.setupEventListeners();
  }
  
  populateSubjects() {
      const container = document.getElementById('subjectsContainer');
      for (const [key, value] of Object.entries(this.subjects)) {
          const btn = document.createElement('div');
          btn.className = 'subject-btn';
          if (key === this.selectedSubject) {
              btn.classList.add('active');
          }
          btn.dataset.subject = key;
          btn.innerHTML = value;
          container.appendChild(btn);
      }
  }

  setupEventListeners() {
    document.querySelectorAll('.subject-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('.subject-btn.active')?.classList.remove('active');
        btn.classList.add('active');
        this.selectedSubject = btn.dataset.subject;
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
    });

    this.setupScroller();
    
    document.getElementById('languageSelect').addEventListener('change', e => this.selectedLanguage = e.target.value);
    
    document.getElementById('responseStyle').addEventListener('change', e => {
      this.responseStyle = e.target.value;
      document.getElementById("examSubmenu").style.display = (this.responseStyle === "exam") ? "block" : "none";
    });

    document.getElementById('examType').addEventListener('change', e => this.examType = e.target.value);
    document.getElementById('solveBtn').addEventListener('click', () => this.solveQuestion());
    
    document.getElementById('modeToggle').addEventListener('click', () => {
      document.body.classList.toggle('dark');
      document.getElementById('modeToggle').classList.toggle('bi-sun-fill');
      document.getElementById('modeToggle').classList.toggle('bi-moon-stars-fill');
    });

    const imageUpload = document.getElementById('imageUpload');
    const fileInput = document.getElementById('fileInput');
    imageUpload.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) this.handleImageUpload(e.target.files[0]);
    });

    document.getElementById("copyBtn").addEventListener("click", () => this.copyResult());
    document.getElementById("printBtn").addEventListener("click", () => window.print());
  }
  
  setupScroller() {
    const container = document.getElementById('subjectsContainer');
    document.getElementById('scrollLeft').addEventListener('click', () => {
        container.scrollBy({ left: -container.clientWidth * 0.8, behavior: 'smooth' });
    });
    document.getElementById('scrollRight').addEventListener('click', () => {
        container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' });
    });

    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
      isDown = true;
      container.style.cursor = 'grabbing';
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mouseup', () => {
      isDown = false;
      container.style.cursor = 'grab';
    });

    container.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;
      container.scrollLeft = scrollLeft - walk;
    });
  }

  async handleImageUpload(file) {
    if (!file.type.startsWith('image/')) return this.showError('Please upload an image file.');
    if (file.size > 4 * 1024 * 1024) return this.showError('Image size must be under 4MB.');

    try {
        const base64 = await this.fileToBase64(file);
        this.uploadedImage = { data: base64.split(',')[1], mimeType: file.type };
        this.renderUploadedImage(base64);
    } catch (error) {
        this.showError('Failed to read the image file.');
        console.error(error);
    }
  }

  renderUploadedImage(base64) {
    const imageUpload = document.getElementById('imageUpload');
    imageUpload.innerHTML = `
        <img src="${base64}" class="image-preview" alt="Uploaded image">
        <button class="remove-image">Remove Image</button>`;
    
    imageUpload.querySelector('.remove-image').addEventListener('click', (e) => {
        e.stopPropagation();
        this.removeImage();
    });
  }
  
  removeImage() {
    this.uploadedImage = null;
    const imageUpload = document.getElementById('imageUpload');
    imageUpload.innerHTML = `
        <span>📷 Tap to upload an image</span>
        <input type="file" id="fileInput" accept="image/*">`;

    document.getElementById('fileInput').addEventListener('change', (e) => {
        if (e.target.files[0]) this.handleImageUpload(e.target.files[0]);
    });
  }

  fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
    });
  }

  copyResult() {
    const content = document.getElementById("resultContent").innerText;
    navigator.clipboard.writeText(content).then(() => {
        const copyBtn = document.getElementById("copyBtn");
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = "✅ Copied!";
        setTimeout(() => { copyBtn.innerHTML = originalText; }, 2000);
    }).catch(() => this.showError("Failed to copy content."));
  }

  createPrompt(q) {
    let prompt = (this.subjectContext[this.selectedSubject] || "You are a subject expert.") + "\n\n";
    if (q) prompt += `Question: ${q}\n\n`;
    if (this.uploadedImage) prompt += "There is an image uploaded with this question. Analyze it to provide the answer.\n\n";
    prompt += this.languageContext[this.selectedLanguage] || "Answer in English.";

    switch(this.responseStyle){
      case "detailed": prompt += "\nProvide a detailed exam-style answer."; break;
      case "shorts": prompt += "\nProvide a short, precise answer."; break;
      case "step": prompt += "\nProvide a step-by-step explanation."; break;
      case "examples": prompt += "\nProvide answer with examples."; break;
      case "exam":
        prompt += (this.examType === "short")
          ? "\nProvide a **short type exam answer** (3-4 sentences, key points only)."
          : "\nProvide a **broad type exam answer** (long, structured with headings, subpoints, and conclusion).";
        break;
    }

    prompt += "\n\n---\n**Formatting Instructions:**\n- Start with a direct answer or definition.\n- Then, provide a detailed explanation.\n- Use Markdown for structure (headings, bold, lists).\n- Render mathematical formulas using LaTeX within `$` for inline (e.g., $x^2$) and `$$` for block (e.g., $$a^2+b^2=c^2$$).";
    return prompt;
  }

  async solveQuestion() {
    const q = document.getElementById('questionInput').value.trim();
    if (!this.selectedLanguage) return this.showError("⚠️ Please select a language!");
    if (!q && !this.uploadedImage) return this.showError("⚠️ Please enter a question or upload an image!");

    this.showLoading(true);
    this.hideError();
    document.getElementById("result").style.display = "none";

    try {
      const p = this.createPrompt(q);
      const r = await this.callGeminiAPI(p);
      this.showResult(r);
    } catch (e) {
      console.error(e);
      this.showError("An error occurred. Please check your API key or try again.");
    } finally {
      this.showLoading(false);
    }
  }

  async callGeminiAPI(prompt) {
    if (!this.apiKey || this.apiKey === "YOUR_GEMINI_API_KEY") {
        return "ERROR: Please replace 'YOUR_GEMINI_API_KEY' in the JavaScript code with your actual Google AI Gemini API key.";
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${this.apiKey}`;
    
    const parts = [{ text: prompt }];
    if (this.uploadedImage) {
        parts.push({
            inline_data: {
                mime_type: this.uploadedImage.mimeType,
                data: this.uploadedImage.data
            }
        });
    }

    const body = { contents: [{ parts: parts }] };
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    
    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error.message || "API request failed");
    }

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No valid answer received from the AI.";
  }

  showLoading(s) {
    document.getElementById("loading").style.display = s ? "block" : "none";
    document.getElementById("solveBtn").disabled = s;
  }

  showResult(content) {
    const container = document.getElementById("resultContent");
    container.innerHTML = marked.parse(content);
    
    renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ]
    });
    document.querySelectorAll('pre code').forEach((block) => {
      hljs.highlightElement(block);
    });

    document.getElementById("result").style.display = "block";
    document.getElementById("result").scrollIntoView({ behavior: 'smooth' });
  }

  showError(m) {
    const e = document.getElementById("error");
    e.textContent = m;
    e.style.display = "block";
  }

  hideError() {
    document.getElementById("error").style.display = "none";
  }

  generateLanguageContext() { return { english:"Answer in English.", bengali:"উত্তর বাংলায় দিন।", hindi:"उत्तर हिंदी में दें।", sanskrit:"संस्कृत में उत्तर दें।", urdu:"اس کا جواب اردو میں دیں۔", nepali:"उत्तर नेपालीमा दिनुहोस्।", tamil:"இதற்கு தமிழ் மொழியில் பதிலளிக்கவும்.", telugu:"దీనికి తెలుగు లో సమాధానం ఇవ్వండి.", malayalam:"ഇതിന് മലയാളത്തിൽ ഉത്തരം നൽകുക.", kannada:"ಇದಕ್ಕೆ ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ.", marathi:"या प्रश्नाचे उत्तर मराठीत द्या.", gujarati:"આનો જવાબ ગુજરાતી માં આપો.", punjabi:"ਇਸਦਾ ਜਵਾਬ ਪੰਜਾਬੀ ਵਿੱਚ ਦਿਓ.", odia:"ଏହାର ଉତ୍ତର ଓଡ଼ିଆରେ ଦିଅ ।" }; }
  generateSubjectContext() { return { math:"Math teacher: step-by-step with formulas & proofs.", physics:"Physics teacher: state laws, derivations & examples.", chemistry:"Chemistry teacher: reactions, equations, and explanation.", biology:"Biology teacher: structure, function, examples.", english:"English teacher: literary context + explanation.", bengali:"Bengali literature teacher: author, context, meaning.", hindi:"Hindi teacher: structured explanation + examples.", sanskrit:"Sanskrit teacher: shloka + explanation.", urdu:"Urdu teacher: poetry/prose references + explanation.", nepali:"Nepali teacher: exam style structured explanation.", history:"History teacher: facts, dates, analysis.", geography:"Geography teacher: concepts with diagrams/maps.", polsc:"Pol. Science teacher: theory, constitution, examples.", philosophy:"Philosophy teacher: thinkers, definitions.", sociology:"Sociology teacher: definitions, case examples.", economics:"Economics teacher: laws, graphs, explanation.", accountancy:"Accountancy teacher: journal, ledger, calculation.", business:"Business Studies teacher: definition + case.", education:"Education teacher: pedagogy + theory.", psychology:"Psychology teacher: theories, examples.", environment:"EVS teacher: cause-effect-analysis.", statistics:"Statistics teacher: formula + numerical solution.", computer:"CS teacher: code snippets + explanation." }; }
}

// Initialize the application
const aiSolver = new AIQuestionSolver();
