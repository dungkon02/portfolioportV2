import React, { useEffect, useState } from 'react';

const App = () => {
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('section');
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <div className="portfolio">
            <header>
                <div className="container">
                    <nav>
                        <div className="logo">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 2L20.5 11.5L30 16L20.5 20.5L16 30L11.5 20.5L2 16L11.5 11.5L16 2Z" fill="url(#logo-gradient)" />
                                <defs>
                                    <linearGradient id="logo-gradient" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#2c3e2f" />
                                        <stop offset="1" stopColor="#b48c48" />
                                    </linearGradient>
                                </defs>
                            </svg>

                        </div>
                        <ul className="nav-links">
                            <li><a href="#home" onClick={(e) => scrollToSection(e, 'home')} style={{ color: activeSection === 'home' ? '#b48c48' : '' }}>Trang chủ</a></li>
                            <li><a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} style={{ color: activeSection === 'skills' ? '#b48c48' : '' }}>Kỹ năng</a></li>
                            <li><a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} style={{ color: activeSection === 'projects' ? '#b48c48' : '' }}>Dự án</a></li>
                            <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} style={{ color: activeSection === 'contact' ? '#b48c48' : '' }}>Liên hệ</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main>
                <section id="home">
                    <div className="container hero">
                        <div className="hero-content">
                            <div className="hero-badge">✨ FRONTEND DEVELOPER</div>
                            <h1>Xin chào, tôi là Nguyễn Đinh Tiến Dũng <br /> Tôi là <span style={{ color: '#b48c48' }}>Frontend Developer</span></h1>
                            <p>Đam mê xây dựng giao diện web hiện đại, tối ưu trải nghiệm người dùng.</p>
                            <div className="hero-buttons">
                                <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="btn btn-primary">Xem dự án <i className="fas fa-arrow-right"></i></a>
                                <a href="https://drive.google.com/file/d/1Nsf7-zeKkJILnM7gUyV87_zGhsmETzkt/view" target="_blank" rel="noopener noreferrer" className="btn btn-outline"><i className="fas fa-file-pdf"></i> Xem CV</a>
                                <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="btn btn-outline">Liên hệ ngay</a>
                            </div>
                        </div>
                        <div className="hero-image">
                            <img src="/img/avatar.png" alt="Avatar Nguyễn Đinh Tiến Dũng" style={{ background: '#f0ede5' }} />
                        </div>
                    </div>
                </section>

                <section id="skills">
                    <div className="container">
                        <h2 className="section-title">Chuyên môn & Công nghệ</h2>
                        <div className="skills-grid">
                            <span className="skill-item">Figma</span>
                            <span className="skill-item">React.js</span>
                            <span className="skill-item">Tailwind CSS</span>
                            <span className="skill-item">Node.js</span>
                            <span className="skill-item">TypeScript</span>
                            <span className="skill-item">HTML/CSS/JS</span>
                        </div>
                    </div>
                </section>

                <section id="projects">
                    <div className="container">
                        <h2 className="section-title">Dự án nổi bật</h2>
                        <div className="projects-grid">
                            <div className="project-card">
                                <div className="project-img">
                                    <img src="/img/image.png" alt="Shop Mã Nguồn" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="project-info">
                                    <h3>Shop Mã Nguồn</h3>
                                    <p>Nơi bán và chia sẻ mã nguồn.</p>
                                    <div className="project-tags">
                                        <span>Nodejs</span>
                                    </div>
                                    <a href="https://shop.dungkon.xyz/" className="project-link">Demo <i className="fas fa-external-link-alt"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="contact">
                    <div className="container">
                        <div className="contact-wrapper">
                            <h2>Bắt đầu dự án mới?</h2>
                            <p style={{ maxWidth: '500px', margin: '0.5rem auto 1.5rem' }}>Hãy để lại lời nhắn hoặc kết nối với tôi qua mạng xã hội. Tôi luôn sẵn sàng hợp tác!</p>
                            <a href="mailto:dungnguyen200214@gmail.com" className="btn btn-primary" style={{ background: '#b48c48', marginBottom: '1.5rem', display: 'inline-block' }}>✉️ dungnguyen200214@gmail.com</a>
                            <div className="social-links">
                                <a href="https://github.com/dungkon02" aria-label="Github"><i className="fab fa-github"></i></a>
                            </div>
                            <p style={{ fontSize: '0.8rem', marginTop: '1.5rem' }}><i className="fas fa-map-marker-alt"></i> Quảng Ninh, Việt Nam</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div className="container">
                    <p>© 2026 Nguyễn Đinh Tiến Dũng — Thiết kế với <i className="fas fa-heart" style={{ color: '#b48c48' }}></i> và đam mê lập trình.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
