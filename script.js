// ==========================================
// 予乐玖舟 - 官网交互脚本
// ==========================================

document.addEventListener('DOMContentLoaded', function () {

    // ---- 移动端导航菜单 ----
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ---- 导航栏滚动效果 ----
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ---- 导航高亮 ----
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollPos = window.pageYOffset + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ---- IntersectionObserver 渐入动画 ----
    var fadeElements = document.querySelectorAll('.fade-in');

    if ('IntersectionObserver' in window) {
        var fadeObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        fadeElements.forEach(function (el) {
            fadeObserver.observe(el);
        });
    } else {
        // 不支持 IntersectionObserver 的浏览器直接显示
        fadeElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // ---- 数字滚动动画（关于我们卡片） ----
    var aboutNumbers = document.querySelectorAll('.about-card-number');
    var numberAnimated = false;

    function animateAboutNumbers() {
        if (numberAnimated) return;

        var aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        var rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            numberAnimated = true;

            aboutNumbers.forEach(function (el) {
                var text = el.textContent.trim();

                // 处理 "160+" 格式
                var match = text.match(/^(\d+)(.*)$/);
                if (match) {
                    var target = parseInt(match[1], 10);
                    var suffix = match[2] || '';
                    var current = 0;
                    var duration = 1500;
                    var step = Math.ceil(target / (duration / 30));

                    var timer = setInterval(function () {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = current + suffix;
                    }, 30);
                }
            });
        }
    }

    window.addEventListener('scroll', animateAboutNumbers);

    // ---- 联系表单处理 ----
    var contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var message = document.getElementById('message').value.trim();

            // 验证
            if (!name) {
                showToast('请填写您的姓名');
                return;
            }

            if (!email) {
                showToast('请填写电子邮箱');
                return;
            }

            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('请输入正确的邮箱地址');
                return;
            }

            if (!message) {
                showToast('请填写留言内容');
                return;
            }

            // 成功提示
            showToast('感谢您的留言！我们将尽快与您联系。');
            contactForm.reset();
        });
    }

    // ---- Toast 提示 ----
    function showToast(msg) {
        // 移除已有的 toast
        var existing = document.querySelector('.toast-msg');
        if (existing) existing.remove();

        var toast = document.createElement('div');
        toast.className = 'toast-msg';
        toast.textContent = msg;
        toast.style.cssText = [
            'position: fixed',
            'top: 90px',
            'left: 50%',
            'transform: translateX(-50%)',
            'background: #1a1a2e',
            'color: #fff',
            'padding: 14px 28px',
            'border-radius: 4px',
            'font-size: 0.9rem',
            'z-index: 9999',
            'box-shadow: 0 8px 30px rgba(0,0,0,0.15)',
            'animation: toastIn 0.3s ease',
            'font-family: "Noto Sans SC", sans-serif'
        ].join(';');

        document.body.appendChild(toast);

        // 添加动画样式（仅一次）
        if (!document.getElementById('toast-style')) {
            var style = document.createElement('style');
            style.id = 'toast-style';
            style.textContent = '@keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(-10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }';
            document.head.appendChild(style);
        }

        setTimeout(function () {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(function () {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // ---- 平滑滚动（兼容性补充） ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offsetTop = target.offsetTop - 72; // 减去导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

});
