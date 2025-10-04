const courses = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn the basics of HTML, CSS, and JavaScript to build your first website from scratch.",
        icon: "💻",
        duration: "8 weeks",
        lessons: [
            { title: "Introduction to HTML", duration: "45 min" },
            { title: "CSS Styling Basics", duration: "60 min" },
            { title: "JavaScript Fundamentals", duration: "90 min" },
            { title: "Responsive Design", duration: "75 min" },
            { title: "Building Your First Website", duration: "120 min" }
        ],
        completed: false
    },
    {
        id: 2,
        title: "Data Science with Python",
        description: "Master data analysis, visualization, and machine learning using Python and popular libraries.",
        icon: "📊",
        duration: "10 weeks",
        lessons: [
            { title: "Python Basics for Data Science", duration: "60 min" },
            { title: "NumPy and Pandas", duration: "90 min" },
            { title: "Data Visualization with Matplotlib", duration: "75 min" },
            { title: "Introduction to Machine Learning", duration: "120 min" },
            { title: "Real-world Data Projects", duration: "150 min" }
        ],
        completed: false
    },
    {
        id: 3,
        title: "Digital Marketing Mastery",
        description: "Discover strategies for SEO, social media marketing, content creation, and analytics.",
        icon: "📱",
        duration: "6 weeks",
        lessons: [
            { title: "Digital Marketing Fundamentals", duration: "50 min" },
            { title: "SEO Best Practices", duration: "70 min" },
            { title: "Social Media Strategy", duration: "80 min" },
            { title: "Content Marketing", duration: "65 min" },
            { title: "Analytics and Optimization", duration: "90 min" }
        ],
        completed: false
    },
    {
        id: 4,
        title: "Mobile App Development",
        description: "Build cross-platform mobile applications using React Native and modern development tools.",
        icon: "📲",
        duration: "12 weeks",
        lessons: [
            { title: "React Native Setup", duration: "45 min" },
            { title: "Building UI Components", duration: "90 min" },
            { title: "Navigation and Routing", duration: "75 min" },
            { title: "State Management", duration: "100 min" },
            { title: "Publishing Your App", duration: "60 min" }
        ],
        completed: false
    }
];

let completedCourses = {};
let currentUser = null;
let users = {};
let isLoginMode = true;

function init() {
    const savedUsers = sessionStorage.getItem('users');
    if (savedUsers) {
        try {
            users = JSON.parse(savedUsers);
        } catch (e) {
            users = {};
        }
    }

    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            loadUserData();
            showMainApp();
        } catch (e) {
            showLogin();
        }
    } else {
        showLogin();
    }
}

function showLogin() {
    document.getElementById('courseList').style.display = 'none';
    document.getElementById('courseDetail').classList.remove('active');
    document.querySelector('.back-btn').style.display = 'none';
    document.getElementById('userInfo').style.display = 'none';

    renderLoginForm();
}

function renderLoginForm() {
    const container = document.getElementById('loginContainer');
    const formTitle = isLoginMode ? 'Welcome Back!' : 'Create Account';
    const formSubtitle = isLoginMode ? 'Login to continue your learning journey' : 'Sign up to start learning';
    const buttonText = isLoginMode ? 'Login' : 'Sign Up';
    const toggleText = isLoginMode ? "Don't have an account? " : "Already have an account? ";
    const toggleLink = isLoginMode ? 'Sign Up' : 'Login';

    container.innerHTML = `
        <div class="login-container">
            <div class="login-box">
                <h2 class="login-title">${formTitle}</h2>
                <p class="login-subtitle">${formSubtitle}</p>
                <div id="errorMessage"></div>
                <form onsubmit="handleAuth(event)">
                    ${!isLoginMode ? `
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" id="fullName" required placeholder="John Doe">
                        </div>
                    ` : ''}
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="email" required placeholder="you@example.com">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="password" required placeholder="••••••••" minlength="6">
                    </div>
                    <button type="submit" class="login-btn">${buttonText}</button>
                </form>
                <div class="toggle-form">
                    ${toggleText}<a class="toggle-link" onclick="toggleAuthMode()">${toggleLink}</a>
                </div>
            </div>
        </div>
    `;
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    renderLoginForm();
}

function handleAuth(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('errorMessage');

    if (isLoginMode) {
        if (users[email] && users[email].password === password) {
            currentUser = { email: email, name: users[email].name };
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
            loadUserData();
            showMainApp();
        } else {
            errorDiv.innerHTML = '<div class="error-message">Invalid email or password</div>';
        }
    } else {
        const fullName = document.getElementById('fullName').value;
        if (users[email]) {
            errorDiv.innerHTML = '<div class="error-message">Email already exists. Please login.</div>';
        } else {
            users[email] = { name: fullName, password: password, completedCourses: {} };
            sessionStorage.setItem('users', JSON.stringify(users));
            currentUser = { email: email, name: fullName };
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
            loadUserData();
            showMainApp();
        }
    }
}

function loadUserData() {
    if (currentUser && users[currentUser.email]) {
        completedCourses = users[currentUser.email].completedCourses || {};
        courses.forEach(course => {
            course.completed = completedCourses[course.id] || false;
        });
    }
}

function saveUserData() {
    if (currentUser && users[currentUser.email]) {
        users[currentUser.email].completedCourses = completedCourses;
        sessionStorage.setItem('users', JSON.stringify(users));
    }
}

function showMainApp() {
    document.getElementById('loginContainer').innerHTML = '';
    document.getElementById('userInfo').style.display = 'flex';
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    renderCourseList();
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    completedCourses = {};
    courses.forEach(course => {
        course.completed = false;
    });
    showLogin();
}

function renderCourseList() {
    const container = document.getElementById('courseList');
    container.innerHTML = courses.map(course => `
        <div class="course-card" onclick="showCourseDetail(${course.id})">
            ${course.completed ? '<div class="completed-badge">✓ Completed</div>' : ''}
            <div class="course-icon">${course.icon}</div>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="duration">⏱️ ${course.duration}</span>
                <span class="lessons-count">📚 ${course.lessons.length} lessons</span>
            </div>
        </div>
    `).join('');

    document.getElementById('courseList').style.display = 'grid';
    document.getElementById('courseDetail').classList.remove('active');
    document.querySelector('.back-btn').style.display = 'none';
}

function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const detailContainer = document.getElementById('courseDetail');
    const progress = course.completed ? 100 : 0;

    detailContainer.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon">${course.icon}</div>
            <h2 class="detail-title">${course.title}</h2>
            <p class="detail-description">${course.description}</p>
            <div class="stats">
                <div class="stat-item">
                    <div class="stat-value">${course.duration}</div>
                    <div class="stat-label">Duration</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${course.lessons.length}</div>
                    <div class="stat-label">Lessons</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${progress}%</div>
                    <div class="stat-label">Progress</div>
                </div>
            </div>
        </div>

        <div class="progress-section">
            <h3 style="margin-bottom: 15px; color: #333;">Course Progress</h3>
            <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${progress}%">${progress}%</div>
            </div>
            <button class="complete-btn" onclick="completeCourse(${course.id})" ${course.completed ? 'disabled' : ''}>
                ${course.completed ? '✓ Course Completed' : 'Mark as Completed'}
            </button>
        </div>

        <div class="lessons-section">
            <h3 class="lessons-title">Course Lessons</h3>
            ${course.lessons.map((lesson, index) => `
                <div class="lesson-item">
                    <div class="lesson-number">${index + 1}</div>
                    <div class="lesson-info">
                        <div class="lesson-title">${lesson.title}</div>
                        <div class="lesson-duration">⏱️ ${lesson.duration}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('courseList').style.display = 'none';
    detailContainer.classList.add('active');
    document.querySelector('.back-btn').style.display = 'block';
}

function completeCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course || course.completed) return;

    course.completed = true;
    completedCourses[courseId] = true;
    saveUserData();

    showCourseDetail(courseId);
}

function showCourseList() {
    renderCourseList();
}


init();