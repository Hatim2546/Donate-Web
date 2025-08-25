document.addEventListener('DOMContentLoaded', function() {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Donation Modal
    const donateButtons = document.querySelectorAll('.donate-btn');
    donateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectName = this.getAttribute('data-project');
            document.getElementById('projectName').textContent = projectName;
            const donationModal = new bootstrap.Modal(document.getElementById('donationModal'));
            donationModal.show();
        });
    });

    // Recent Donors List
    const initRecentDonors = function() {
        // ข้อมูลตัวอย่างผู้บริจาค
        let donorsData = [
            {
                name: 'คุณสมชาย ใจดี',
                project: 'ทุนการศึกษาเพื่อน้อง',
                amount: 50000,
                time: '2 ชั่วโมงที่แล้ว',
                isNew: true
            },
            {
                name: 'คุณนภา รักษ์ดี',
                project: 'ซ่อมแซมห้องสมุด',
                amount: 20000,
                time: '3 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'บริษัท ก้าวหน้า จำกัด',
                project: 'อุปกรณ์การเรียน',
                amount: 100000,
                time: '5 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณวิชัย มั่นคง',
                project: 'ทุนการศึกษาเพื่อน้อง',
                amount: 10000,
                time: '6 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณพรทิพย์ ศรีสุข',
                project: 'อุปกรณ์การเรียน',
                amount: 5000,
                time: '8 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณธนา รุ่งเรือง',
                project: 'ซ่อมแซมห้องสมุด',
                amount: 30000,
                time: '10 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณสุดา ภักดี',
                project: 'ทุนการศึกษาเพื่อน้อง',
                amount: 15000,
                time: '12 ชั่วโมงที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณประเสริฐ มีเงิน',
                project: 'อุปกรณ์การเรียน',
                amount: 50000,
                time: '1 วันที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณมานะ ตั้งใจ',
                project: 'ซ่อมแซมห้องสมุด',
                amount: 25000,
                time: '1 วันที่แล้ว',
                isNew: false
            },
            {
                name: 'คุณรัตนา สมบูรณ์',
                project: 'ทุนการศึกษาเพื่อน้อง',
                amount: 20000,
                time: '2 วันที่แล้ว',
                isNew: false
            }
        ];
        
        const donorsList = document.getElementById('donorsList');
        const searchInput = document.getElementById('donorSearch');
        const filterButtons = document.querySelectorAll('.filter-buttons .btn');
        const showMoreButton = document.getElementById('showMoreDonors');
        
        let currentFilter = 'all';
        let visibleDonors = 5;
        
        // แสดงรายชื่อผู้บริจาค
        const renderDonors = function() {
            if (!donorsList) return;
            
            donorsList.innerHTML = '';
            
            const filteredDonors = donorsData.filter(donor => {
                const matchesSearch = donor.name.toLowerCase().includes((searchInput?.value || '').toLowerCase());
                const matchesFilter = currentFilter === 'all' || donor.project === currentFilter;
                return matchesSearch && matchesFilter;
            });
            
            if (filteredDonors.length === 0) {
                donorsList.innerHTML = '<div class="no-results">ไม่พบรายชื่อผู้บริจาคที่ตรงกับเงื่อนไข</div>';
                if (showMoreButton) showMoreButton.style.display = 'none';
                return;
            }
            
            filteredDonors.slice(0, visibleDonors).forEach(donor => {
                const donorItem = document.createElement('div');
                donorItem.className = `donor-item ${donor.isNew ? 'new-donor' : ''}`;
                
                const initial = donor.name.charAt(0);
                
                donorItem.innerHTML = `
                    <div class="donor-avatar">${initial}</div>
                    <div class="donor-info">
                        <div class="donor-name">${donor.name}</div>
                        <div class="donor-details">
                            <span class="donor-project">${donor.project}</span>
                            <span class="donor-amount">${donor.amount.toLocaleString()} บาท</span>
                        </div>
                        <div class="donor-time">${donor.time}</div>
                    </div>
                `;
                
                donorsList.appendChild(donorItem);
            });
            
            // แสดงหรือซ่อนปุ่ม "แสดงเพิ่มเติม"
            if (showMoreButton) {
                if (filteredDonors.length > visibleDonors) {
                    showMoreButton.style.display = 'inline-block';
                } else {
                    showMoreButton.style.display = 'none';
                }
            }
        };
        
        // ค้นหาผู้บริจาค
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                visibleDonors = 5;
                renderDonors();
            });
        }
        
        // กรองตามโครงการ
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                currentFilter = this.getAttribute('data-filter');
                visibleDonors = 5;
                renderDonors();
            });
        });
        
        // แสดงรายชื่อเพิ่มเติม
        if (showMoreButton) {
            showMoreButton.addEventListener('click', function() {
                visibleDonors += 5;
                renderDonors();
            });
        }
        
        // จำลองการมีผู้บริจาคใหม่
        const simulateNewDonation = function() {
            const projects = ['ทุนการศึกษาเพื่อน้อง', 'ซ่อมแซมห้องสมุด', 'อุปกรณ์การเรียน'];
            const names = [
                'คุณมานี มีทรัพย์', 'คุณสมศักดิ์ ศรีสุข', 'คุณวิภา ใจดี', 
                'คุณประสิทธิ์ มั่งมี', 'คุณนารี รักดี', 'คุณสมหมาย ใจงาม',
                'บริษัท รุ่งเรือง จำกัด', 'คุณสุชาติ มีเงิน', 'คุณนภา สดใส'
            ];
            
            const randomName = names[Math.floor(Math.random() * names.length)];
            const randomProject = projects[Math.floor(Math.random() * projects.length)];
            const randomAmount = Math.floor(Math.random() * 5 + 1) * 1000;
            
            const newDonor = {
                name: randomName,
                project: randomProject,
                amount: randomAmount,
                time: 'เมื่อสักครู่',
                isNew: true
            };
            
            donorsData.unshift(newDonor);
            
            // อัพเดทยอดบริจาค
            updateDonationAmount(randomAmount);
            
            // ลบสถานะ "ใหม่" หลังจาก 30 วินาที
            setTimeout(() => {
                newDonor.isNew = false;
                renderDonors();
            }, 30000);
            
            renderDonors();
        };
        
        // แสดงรายชื่อผู้บริจาคเมื่อโหลดหน้าเว็บ
        renderDonors();
        
        // จำลองการมีผู้บริจาคใหม่ทุก 45-90 วินาที
        setInterval(() => {
            simulateNewDonation();
        }, Math.random() * 45000 + 45000);
    };
    
    initRecentDonors();
    
    // Animation on Scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.project-card, .counter-box, .thank-you-box, .contact-info, .contact-form');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        elements.forEach(element => {
            element.classList.add('fade-in');
            observer.observe(element);
        });
    };
    
    // เพิ่ม CSS สำหรับ animation
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    animateOnScroll();
    
    // Progress Bar Animation
    const animateProgressBars = function() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('aria-valuenow') + '%';
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 200);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        progressBars.forEach(bar => {
            bar.style.width = '0%';
            observer.observe(bar);
        });
    };
    
    animateProgressBars();
    
    // อัพเดทยอดบริจาค
    const updateDonationAmount = function(amount) {
        const totalDonationElement = document.getElementById('totalDonation');
        const donationAmountElement = document.querySelector('.donation-amount');
        
        if (totalDonationElement) {
            const currentTotal = parseInt(totalDonationElement.textContent.replace(/[^\d]/g, ''));
            const newTotal = currentTotal + amount;
            totalDonationElement.textContent = newTotal.toLocaleString() + ' บาท';
            
            // อัพเดท progress bar
            const progressBar = document.querySelector('.counter-section .progress-bar');
            if (progressBar) {
                const percentage = Math.min(Math.round((newTotal / 5000000) * 100), 100);
                progressBar.style.width = percentage + '%';
                progressBar.setAttribute('aria-valuenow', percentage);
                progressBar.textContent = percentage + '%';
            }
        }
        
        if (donationAmountElement) {
            const currentAmount = parseInt(donationAmountElement.textContent.replace(/[^\d]/g, ''));
            const newAmount = currentAmount + amount;
            donationAmountElement.textContent = newAmount.toLocaleString() + ' บาท';
        }
    };
    
    // Form Submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // จำลองการส่งข้อมูล
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> กำลังส่ง...';
            
            setTimeout(() => {
                // สร้าง alert แจ้งเตือน
                const alertElement = document.createElement('div');
                alertElement.className = 'alert alert-success mt-3';
                alertElement.textContent = 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อเรา';
                
                // เพิ่ม alert เข้าไปในฟอร์ม
                this.appendChild(alertElement);
                
                // รีเซ็ตฟอร์ม
                this.reset();
                
                // คืนค่าปุ่ม
                submitButton.disabled = false;
                submitButton.textContent = originalText;
                
                // ลบ alert หลังจาก 5 วินาที
                setTimeout(() => {
                    alertElement.remove();
                }, 5000);
            }, 1500);
        });
    }
    
    // ปรับปรุงข้อความขอบคุณเมื่อมีการบริจาค
    const updateThankYouMessage = function() {
        const donationAmount = document.querySelector('.donation-amount');
        if (donationAmount) {
            // จำลองการอัพเดทยอดบริจาค
            setInterval(() => {
                const currentAmount = parseInt(donationAmount.textContent.replace(/[^\d]/g, ''));
                const newAmount = currentAmount + Math.floor(Math.random() * 1000 + 500);
                donationAmount.textContent = newAmount.toLocaleString() + ' บาท';
            }, 60000); // อัพเดททุก 1 นาที
        }
    };
    
    updateThankYouMessage();
    
    // อัพเดทจำนวนผู้บริจาค
    const updateDonorCount = function() {
        const donorCountElement = document.getElementById('donorCount');
        if (donorCountElement) {
            let currentCount = parseInt(donorCountElement.textContent);
            
            // อัพเดทจำนวนผู้บริจาคทุก 2 นาที
            setInterval(() => {
                currentCount += Math.floor(Math.random() * 3) + 1;
                donorCountElement.textContent = currentCount + ' คน';
            }, 120000);
        }
    };
    
    updateDonorCount();
});

