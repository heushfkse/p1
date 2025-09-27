// 翻译配置
const translations = {
    'zh-CN': {
        // 导航
        nav_home: '首页',
        nav_about: '关于我',
        nav_skills: '技能',
        nav_timeline: '时间线',
        nav_portfolio: '作品',
        nav_contact: '联系我',
        
        // 主页
        hero_title: '你好，我是章海丰',
        hero_subtitle: '全栈开发工程师',
        hero_description: '专注于创建优雅高效的数字解决方案，拥有丰富的前端和后端开发经验。',
        btn_view_works: '查看作品',
        btn_contact_me: '联系我',
        
        // 关于我
        section_about: '关于我',
        about_text_1: '我是一名充满热情的全栈开发工程师，拥有5年以上的开发经验。我专注于创建高质量、可扩展的Web应用程序，并始终追求代码的优雅和效率。',
        about_text_2: '我相信技术应该为人类服务，致力于通过技术解决实际问题，改善人们的生活质量。',
        about_stat_1: '优秀毕业生',
        about_stat_2: 'MVP认证',
        about_stat_3: '开发者认证',
        
        // 项目
        section_projects: '我的项目',
        project_title_1: '电商平台',
        project_desc_1: '基于React和Node.js构建的现代化电商平台，支持在线支付、库存管理等功能。',
        project_title_2: '数据分析系统',
        project_desc_2: '使用Python和机器学习技术开发的数据分析系统，帮助企业做出数据驱动的决策。',
        project_title_3: '移动应用',
        project_desc_3: '跨平台移动应用开发，使用React Native框架，提供优秀的用户体验。',
        project_link: '查看详情',
        tech_python: 'Python',
        tech_cpp: 'C++',
        tech_redis: 'Redis',
        tech_rust: 'Rust',
        tech_kafka: 'Kafka',
        tech_es: 'ElasticSearch',
        tech_docker: 'Docker',
        tech_k8s: 'Kubernetes',
        tech_react: 'React',
        tech_node: 'Node.js',
        tech_ml: '机器学习',
        tech_react_native: 'React Native',
        
        // 技能
        section_skills: '我的技能',
        skill_core: '核心技术',
        skill_backend: '后端技术',
        skill_cpp: 'C++',
        skill_middleware: '消息中间件',
        skill_realtime: '实时数据处理',
        skill_arch: '高可用架构',
        
        // 时间线
        section_timeline: '专业经历',
        timeline_title_1: '高级全栈开发工程师',
        timeline_desc_1: '负责大型Web应用的架构设计和开发，带领团队完成多个重要项目。',
        timeline_title_2: '全栈开发工程师',
        timeline_desc_2: '参与多个客户项目的开发，积累了丰富的项目经验和技术能力。',
        timeline_title_3: '前端开发工程师',
        timeline_desc_3: '专注于前端开发，掌握了现代前端技术栈和最佳实践。',
        timeline_title_4: '计算机科学学士',
        timeline_desc_4: '在大学期间系统学习了计算机科学理论，为后续的技术发展奠定了坚实基础。',
        
        // 联系
        section_contact: '联系我',
        contact_info: '让我们一起合作',
        contact_social: '通过以下方式与我联系，或者通过社交媒体了解更多关于我的信息。',
        contact_email: '邮箱',
        contact_phone: '电话',
        contact_location: '位置',
        contact_form_name: '您的姓名',
        contact_form_email: '您的邮箱',
        contact_form_message: '留言',
        contact_form_submit: '发送消息',
        
        // 页脚
        footer_copyright: '© 2025 我的作品集. 保留所有权利.'
    },
    'en': {
        // 导航
        nav_home: 'Home',
        nav_about: 'About',
        nav_skills: 'Skills',
        nav_timeline: 'Timeline',
        nav_portfolio: 'Portfolio',
        nav_contact: 'Contact',
        
        // 主页
        hero_title: 'Hello, I am Zhang Haifeng',
        hero_subtitle: 'Full Stack Developer',
        hero_description: 'Focused on creating elegant and efficient digital solutions with rich experience in frontend and backend development.',
        btn_view_works: 'View Works',
        btn_contact_me: 'Contact Me',
        
        // 关于我
        section_about: 'About Me',
        about_text_1: 'I am a passionate full stack developer with over 5 years of development experience. I focus on creating high-quality, scalable web applications and always pursue elegant and efficient code.',
        about_text_2: 'I believe technology should serve humanity and am committed to solving practical problems through technology to improve people\'s quality of life.',
        about_stat_1: 'Excellent Graduate',
        about_stat_2: 'MVP Certification',
        about_stat_3: 'Developer Certification',
        
        // 项目
        section_projects: 'My Projects',
        project_title_1: 'E-commerce Platform',
        project_desc_1: 'Modern e-commerce platform built with React and Node.js, supporting online payments and inventory management.',
        project_title_2: 'Data Analysis System',
        project_desc_2: 'Data analysis system developed using Python and machine learning technology to help businesses make data-driven decisions.',
        project_title_3: 'Mobile Application',
        project_desc_3: 'Cross-platform mobile app development using React Native framework, providing excellent user experience.',
        project_link: 'View Details',
        tech_python: 'Python',
        tech_cpp: 'C++',
        tech_redis: 'Redis',
        tech_rust: 'Rust',
        tech_kafka: 'Kafka',
        tech_es: 'ElasticSearch',
        tech_docker: 'Docker',
        tech_k8s: 'Kubernetes',
        tech_react: 'React',
        tech_node: 'Node.js',
        tech_ml: 'Machine Learning',
        tech_react_native: 'React Native',
        
        // 技能
        section_skills: 'My Skills',
        skill_core: 'Core Technologies',
        skill_backend: 'Backend Technologies',
        skill_cpp: 'C++',
        skill_middleware: 'Message Middleware',
        skill_realtime: 'Real-time Data Processing',
        skill_arch: 'High Availability Architecture',
        
        // 时间线
        section_timeline: 'Professional Experience',
        timeline_title_1: 'Senior Full Stack Developer',
        timeline_desc_1: 'Responsible for architecture design and development of large-scale web applications, leading the team to complete multiple important projects.',
        timeline_title_2: 'Full Stack Developer',
        timeline_desc_2: 'Participated in development of multiple client projects, accumulating rich project experience and technical skills.',
        timeline_title_3: 'Frontend Developer',
        timeline_desc_3: 'Focused on frontend development, mastering modern frontend technology stack and best practices.',
        timeline_title_4: 'Bachelor of Computer Science',
        timeline_desc_4: 'Systematically studied computer science theory during university, laying a solid foundation for subsequent technical development.',
        
        // 联系
        section_contact: 'Contact Me',
        contact_info: 'Let\'s Work Together',
        contact_social: 'Contact me through the following ways, or learn more about me through social media.',
        contact_email: 'Email',
        contact_phone: 'Phone',
        contact_location: 'Location',
        contact_form_name: 'Your Name',
        contact_form_email: 'Your Email',
        contact_form_message: 'Message',
        contact_form_submit: 'Send Message',
        
        // 页脚
        footer_copyright: '© 2025 My Portfolio. All rights reserved.'
    }
};

// 当前语言
let currentLanguage = 'zh-CN';

// 切换语言
function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    updateLanguage();
    updateActiveLangButton();
}

// 更新语言显示
function updateLanguage() {
    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // 更新带有 data-i18n-placeholder 属性的元素
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });
}

// 更新活跃的语言按钮
function updateActiveLangButton() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes('中文') && currentLanguage === 'zh-CN') {
            btn.classList.add('active');
        } else if (btn.textContent.includes('EN') && currentLanguage === 'en') {
            btn.classList.add('active');
        }
    });
}

// 初始化语言
function initLanguage() {
    const savedLanguage = localStorage.getItem('language') || 'zh-CN';
    currentLanguage = savedLanguage;
    updateLanguage();
    updateActiveLangButton();
}

// 页面加载完成后初始化语言
document.addEventListener('DOMContentLoaded', initLanguage);

// 主题切换功能
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    const navbar = document.querySelector('.navbar');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
    
    // 立即更新导航栏样式
    updateNavbarTheme();
    
    // 立即更新项目卡片样式
    updateProjectCardsTheme();
}

// 更新导航栏主题样式
function updateNavbarTheme() {
    const navbar = document.querySelector('.navbar');
    const isDarkMode = document.body.classList.contains('dark-mode');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        if (isDarkMode) {
            navbar.style.background = 'rgba(26, 26, 26, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    } else {
        if (isDarkMode) {
            navbar.style.background = 'rgba(26, 26, 26, 0.95)';
            navbar.style.boxShadow = 'none';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }
}

// 更新项目卡片主题样式
function updateProjectCardsTheme() {
    const projectCards = document.querySelectorAll('.project-card');
    const skillCategories = document.querySelectorAll('.skill-category');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const contactItems = document.querySelectorAll('.contact-item');
    const skillItems = document.querySelectorAll('.skill-item');
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    // 更新项目卡片
    projectCards.forEach(card => {
        if (isDarkMode) {
            // 确保深色模式下的样式
            card.style.backgroundColor = '#2d2d2d';
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        } else {
            // 恢复浅色模式下的样式
            card.style.backgroundColor = 'white';
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // 更新技能分类
    skillCategories.forEach(category => {
        if (isDarkMode) {
            category.style.backgroundColor = '#2d2d2d';
            category.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        } else {
            category.style.backgroundColor = 'white';
            category.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // 更新时间线项目
    timelineItems.forEach(item => {
        if (isDarkMode) {
            item.style.backgroundColor = '#2d2d2d';
            item.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        } else {
            item.style.backgroundColor = 'white';
            item.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // 更新联系表单项
    contactItems.forEach(item => {
        if (isDarkMode) {
            item.style.backgroundColor = '#2d2d2d';
        } else {
            item.style.backgroundColor = 'white';
        }
    });
    
    // 更新技能条
    skillItems.forEach(item => {
        if (isDarkMode) {
            item.style.backgroundColor = '#2d2d2d';
        } else {
            item.style.backgroundColor = 'white';
        }
    });
}

// 初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    } else {
        body.classList.remove('dark-mode');
        themeIcon.textContent = '🌙';
    }
    
    // 初始化导航栏主题样式
    setTimeout(updateNavbarTheme, 100); // 稍微延迟以确保DOM完全加载
    
    // 确保项目卡片样式正确应用
    updateProjectCardsTheme();
}

// 页面加载完成后初始化主题
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();
    initTheme();
});