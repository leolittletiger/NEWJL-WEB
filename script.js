// 技能气泡固定位置动画
class SkillBubbleAnimation {
    constructor() {
        this.bubbles = document.querySelectorAll('.skill-bubble');
        this.container = document.querySelector('.skill-bubbles-container');
        this.currentIndex = 0;
        this.bubbleDuration = 4000; // 4秒存在时间
        this.maxVisibleBubbles = 8; // 同时最多8个气泡
        this.visibleBubbles = new Set();
        this.fixedPositions = [
            // 上排4个位置
            { x: '8%', y: '12%' },
            { x: '28%', y: '18%' },
            { x: '58%', y: '15%' },
            { x: '78%', y: '22%' },
            // 下排4个位置
            { x: '12%', y: '68%' },
            { x: '32%', y: '72%' },
            { x: '62%', y: '75%' },
            { x: '82%', y: '78%' }
        ];
        this.init();
    }

    init() {
        // 设置所有气泡的固定位置
        this.setupFixedPositions();
        // 开始显示气泡
        this.startBubbleAnimation();
        
        // 监听窗口大小变化，重新设置位置
        window.addEventListener('resize', () => {
            this.setupFixedPositions();
        });
    }

    setupFixedPositions() {
        // 检测屏幕尺寸，使用不同的位置布局
        const isMobile = window.innerWidth <= 768;
        const positions = isMobile ? this.getMobilePositions() : this.fixedPositions;
        
        this.bubbles.forEach((bubble, index) => {
            const positionIndex = index % positions.length;
            const position = positions[positionIndex];
            
            bubble.style.left = position.x;
            bubble.style.top = position.y;
            bubble.style.position = 'absolute';
            bubble.style.opacity = '0';
            bubble.style.transform = 'scale(0.8)';
            bubble.style.zIndex = '5'; // 确保在文字上方
        });
    }

    getMobilePositions() {
        return [
            // 手机端上排4个位置 - 更均匀分布
            { x: '5%', y: '8%' },
            { x: '30%', y: '12%' },
            { x: '55%', y: '10%' },
            { x: '75%', y: '15%' },
            // 手机端下排4个位置 - 更均匀分布
            { x: '8%', y: '70%' },
            { x: '33%', y: '75%' },
            { x: '58%', y: '78%' },
            { x: '75%', y: '82%' }
        ];
    }

    startBubbleAnimation() {
        // 立即显示第一个气泡
        this.showNextBubble();
    }

    showNextBubble() {
        if (this.visibleBubbles.size >= this.maxVisibleBubbles) {
            // 如果已经有8个气泡，先隐藏最老的一个
            this.hideOldestBubble();
        }

        if (this.currentIndex >= this.bubbles.length) {
            this.currentIndex = 0; // 重新开始循环
        }

        // 使用自定义的出现顺序：18352746
        const customOrder = [0, 7, 2, 4, 1, 6, 3, 5]; // 对应18352746的位置索引
        const positionIndex = customOrder[this.currentIndex % 8];
        const bubble = this.bubbles[positionIndex];
        
        // 显示气泡（无感渐显）
        bubble.style.opacity = '0';
        bubble.style.transform = 'scale(0.8)';
        
        // 渐显动画
        bubble.animate([
            { opacity: 0, transform: 'scale(0.8)' },
            { opacity: 0.9, transform: 'scale(1)' }
        ], {
            duration: 800,
            easing: 'ease-out',
            fill: 'forwards'
        });
        
        // 添加舒缓的上下飘动动画
        this.addFloatingAnimation(bubble);
        
        // 记录为可见气泡
        this.visibleBubbles.add(bubble);
        
        // 4秒后隐藏气泡
        setTimeout(() => {
            this.hideBubble(bubble);
        }, this.bubbleDuration);
        
        // 下一个气泡
        this.currentIndex++;
        
        // 设置下一个气泡的显示时间（上下交替效果）
        const nextDelay = 1200 + Math.random() * 800;
        setTimeout(() => {
            this.showNextBubble();
        }, nextDelay);
    }

    hideBubble(bubble) {
        // 停止浮动动画
        if (bubble._animation) {
            bubble._animation.cancel();
        }
        
        // 从可见气泡集合中移除
        this.visibleBubbles.delete(bubble);
        
        // 无感渐隐动画
        bubble.animate([
            { opacity: 0.9, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0.8)' }
        ], {
            duration: 800,
            easing: 'ease-in',
            fill: 'forwards'
        });
    }

    hideOldestBubble() {
        if (this.visibleBubbles.size === 0) return;
        
        // 找到最老的气泡（第一个可见的）
        const oldestBubble = this.visibleBubbles.values().next().value;
        this.hideBubble(oldestBubble);
    }

    addFloatingAnimation(bubble) {
        const duration = 3000 + Math.random() * 1000;
        const distance = 12 + Math.random() * 8;
        
        const animation = bubble.animate([
            { transform: 'translateY(0px)' },
            { transform: `translateY(-${distance}px)` },
            { transform: 'translateY(0px)' }
        ], {
            duration: duration,
            easing: 'ease-in-out',
            iterations: Infinity,
            direction: 'alternate'
        });

        // 存储动画引用以便后续清理
        bubble._animation = animation;
    }
}

// 技能随机浮动动画（用于下方技能区域）
class SkillFloatingAnimation {
    constructor() {
        this.skillTags = document.querySelectorAll('.skill-tag');
        this.isAnimating = false;
        this.init();
    }

    init() {
        // 为每个技能标签添加随机浮动动画
        this.skillTags.forEach((tag, index) => {
            // 随机延迟开始动画
            const delay = Math.random() * 5000;
            setTimeout(() => {
                this.startFloatingAnimation(tag);
            }, delay);
        });
    }

    startFloatingAnimation(element) {
        if (this.isAnimating) return;
        
        // 创建浮动动画
        const animation = element.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
            { transform: 'translateY(-10px) rotate(2deg)', opacity: 0.8 },
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'ease-in-out',
            iterations: Infinity,
            direction: 'alternate'
        });

        // 随机暂停和恢复动画
        setInterval(() => {
            if (Math.random() > 0.7) {
                animation.pause();
                setTimeout(() => {
                    animation.play();
                }, Math.random() * 3000 + 1000);
            }
        }, 5000);
    }
}

// AI聊天助手功能
class AIChatbot {
    constructor() {
        this.chatbot = document.getElementById('aiChatbot');
        this.toggle = document.getElementById('chatbotToggle');
        this.window = document.getElementById('chatbotWindow');
        this.closeBtn = document.getElementById('closeChatbot');
        this.messages = document.getElementById('chatbotMessages');
        this.input = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.isOpen = false;
        this.isLoading = false;
        
        // DeepSeek API 配置
        this.apiKey = 'sk-c34459c0439c42a1a80e2a1259c0dbe9';
        this.apiUrl = 'https://api.deepseek.com/chat/completions';
        this.model = 'deepseek-chat';
        
        // 个人信息
        this.personalInfo = {
            name: '李东澳',
            position: '机械/自动化相关工作岗位',
            gender: '男',
            location: '辽宁沈阳',
            birthDate: '2024.06.17',
            phone: '15712454281',
            email: '17192413622@163.com',
            github: 'https://github.com/Lihu-PR',
            wechat: 'lihu15712454281',
            qq: '2750009866',
            education: '辽宁工业大学 机器人工程 / 本科 (2022.09 - 2026.06)',
            awards: '全国三维数字化创新设计大赛精英联赛国家级三等奖、辽宁省本科大学生机械创新设计大赛省级三等奖、辽宁省本科大学生计算机设计竞赛省级二等奖、第二十七届中国机器人及人工智能大赛省级三等奖、辽宁省"创新杯"未来飞行器设计大赛省级一等奖、第四届辽宁省智能制造科普创意创新大赛省级三等奖等19项',
            skills: 'SolidWorks机械结构设计、MATLAB仿真、AutoCAD工程制图、Ansys结构分析和流体动力学分析、Arduino和kail开发板编程、Portal梯形图操控单片机、ABB机械臂操控、RobotStudio软件、AndroidAPP/微信小程序/网站全栈开发、达芬奇/pr/剪映视频剪辑、KeyShot产品图渲染、Blender/UE5建模场景渲染、摄影摄像、PS/LR图像处理、CursorAI编程、无人机操控、StableDiffusionAI图像生成、TopazAI图像修复、Kali网络渗透、Linux使用、前端HTML/CSS/JS、后端C/Java/Python、Git协同开发、MySQL数据库',
            projects: '基于AI的全领域全语言音视频转译APP开发、胡萝卜收获一体机实物样机制作、遥控全地形车和视觉全自主车制作、《缘与圆·寻径》纪录片拍摄与剪辑、基于Gemini图像识别的健康管理微信小程序开发',
            experience: '观典防务特种装备有限公司装调技术员(2025.07-2025.08)、辽宁双华焊割装备有限公司实习生(2025.07)、辽宁工业大学实训基地实习生(2024.09)',
            selfEvaluation: '在技术上精益求精，热爱学习新鲜事物，对一切科技相关的事物都报以热情，可将所学之物结合当前所需，优化自己的工作流，提高工作效率。善于学习缺少的任何知识来实现目标。',
            family: '李东澳的好姐姐是张跃赢'
        };
        
        this.init();
    }

    init() {
        this.toggle.addEventListener('click', () => this.toggleChatbot());
        this.closeBtn.addEventListener('click', () => this.closeChatbot());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
    }

    toggleChatbot() {
        if (this.isOpen) {
            this.closeChatbot();
        } else {
            this.openChatbot();
        }
    }

    openChatbot() {
        this.window.classList.add('active');
        this.isOpen = true;
        this.input.focus();
    }

    closeChatbot() {
        this.window.classList.remove('active');
        this.isOpen = false;
    }

    async sendMessage() {
        const message = this.input.value.trim();
        if (!message || this.isLoading) return;

        // 添加用户消息
        this.addMessage(message, 'user');
        this.input.value = '';
        this.setLoading(true);

        try {
            await this.getAIResponse(message);
        } catch (error) {
            console.error('AI响应错误:', error);
            this.addMessage('抱歉，我现在无法回复您的消息。请稍后再试。', 'ai');
        } finally {
            this.setLoading(false);
        }
    }

    async getAIResponse(userMessage) {
        const systemPrompt = `你是李东澳的AI助手，专门帮助访客了解李东澳的简历信息。请根据以下信息回答访客的问题：

个人信息：
- 姓名：${this.personalInfo.name}
- 求职意向：${this.personalInfo.position}
- 性别：${this.personalInfo.gender}
- 现居：${this.personalInfo.location}
- 出生日期：${this.personalInfo.birthDate}
- 电话：${this.personalInfo.phone}
- 邮箱：${this.personalInfo.email}
- GitHub：${this.personalInfo.github}
- 微信：${this.personalInfo.wechat}
- QQ：${this.personalInfo.qq}

教育背景：${this.personalInfo.education}

获奖经历：${this.personalInfo.awards}

专业技能：${this.personalInfo.skills}

项目经历：${this.personalInfo.projects}

实习经历：${this.personalInfo.experience}

自我评价：${this.personalInfo.selfEvaluation}

家庭信息：${this.personalInfo.family}

重要提示：只有当访客明确询问关于"姐姐"、"家人"、"家庭"等相关问题时，才提及家庭信息。如果没有提到这些关键词，请不要主动提及家庭信息。

请用友好、专业的语气回答访客的问题，重点突出李东澳的技术能力和项目经验。如果访客询问联系方式，请提供相关信息。回答要简洁明了，避免过于冗长。`;

        const messages = [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage }
        ];

        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.model,
                messages: messages,
                stream: true,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let aiMessageDiv = this.addMessage('', 'ai', true);

        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6);
                        if (data === '[DONE]') {
                            return;
                        }

                        try {
                            const parsed = JSON.parse(data);
                            const content = parsed.choices?.[0]?.delta?.content;
                            if (content) {
                                this.appendToMessage(aiMessageDiv, content);
                            }
                        } catch (e) {
                            // 忽略解析错误
                        }
                    }
                }
            }
        } finally {
            reader.releaseLock();
        }
    }

    addMessage(content, type, isStreaming = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        if (type === 'ai' && !isStreaming) {
            // 将换行符转换为<br>标签
            content = content.replace(/\n/g, '<br>');
            messageDiv.innerHTML = content;
        } else if (type === 'ai' && isStreaming) {
            messageDiv.innerHTML = '';
        } else {
            messageDiv.textContent = content;
        }

        this.messages.appendChild(messageDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
        
        return messageDiv;
    }

    appendToMessage(messageDiv, content) {
        messageDiv.innerHTML += content.replace(/\n/g, '<br>');
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    setLoading(loading) {
        this.isLoading = loading;
        this.sendBtn.disabled = loading;
        this.input.disabled = loading;
        
        if (loading) {
            this.sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        } else {
            this.sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        }
    }
}

// 平滑滚动效果
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // 为所有内部链接添加平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// 视差滚动效果
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.particle');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

// 元素进入视口动画
class IntersectionObserver {
    constructor() {
        this.init();
    }

    init() {
        const observer = new window.IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // 观察所有需要动画的元素
        const animatedElements = document.querySelectorAll('.skill-category, .award-card, .project-card, .timeline-item, .education-card, .about-content');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// 鼠标跟随效果 - 已禁用
class MouseFollower {
    constructor() {
        // 不再创建鼠标跟随效果
        this.init();
    }

    init() {
        // 移除鼠标跟随效果，保持代码结构但不执行
        return;
    }
}

// 主题切换功能
class ThemeToggle {
    constructor() {
        this.init();
    }

    init() {
        // 检测系统主题偏好
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        
        // 监听主题变化
        prefersDark.addEventListener('change', (e) => {
            this.updateTheme(e.matches);
        });

        // 初始化主题
        this.updateTheme(prefersDark.matches);
    }

    updateTheme(isDark) {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    }
}

// 页面加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', () => {
    // 初始化所有功能模块
    new SkillBubbleAnimation();
    new SkillFloatingAnimation();
    new AIChatbot();
    new SmoothScroll();
    new ParallaxEffect();
    new IntersectionObserver();
    new MouseFollower();
    new ThemeToggle();

    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // 添加键盘快捷键
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K 打开聊天助手
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const chatbot = document.getElementById('aiChatbot');
            const toggle = document.getElementById('chatbotToggle');
            toggle.click();
        }
        
        // ESC 关闭聊天助手
        if (e.key === 'Escape') {
            const chatbotWindow = document.getElementById('chatbotWindow');
            if (chatbotWindow.classList.contains('active')) {
                const closeBtn = document.getElementById('closeChatbot');
                closeBtn.click();
            }
        }
    });

    // 添加触摸设备支持
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }

    // 性能优化：预加载关键资源
    const preloadLinks = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
    ];

    preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
});

// 错误处理
window.addEventListener('error', (e) => {
    console.error('页面错误:', e.error);
});

// 页面可见性变化处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.querySelectorAll('.particle').forEach(particle => {
            particle.style.animationPlayState = 'paused';
        });
    } else {
        // 页面显示时恢复动画
        document.querySelectorAll('.particle').forEach(particle => {
            particle.style.animationPlayState = 'running';
        });
    }
});
