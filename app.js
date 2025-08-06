<!DOCTYPE html>
<html lang="az">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RISGroup - Mərmər & Kafel Geri Qaytarılma</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #6a5acd;
            --primary-dark: #5649b0;
            --secondary: #d4af37;
            --dark: #2c2c54;
            --light: #f8f9fa;
            --gray: #6c757d;
            --success: #28a745;
            --shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            --transition: all 0.3s ease;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #f4f6fa, #e8ebf3);
            color: #333;
            overflow-x: hidden;
            padding-top: 60px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 15px;
        }

        /* MAIN CONTENT */
        .returns-container {
            background: white;
            border-radius: 15px;
            box-shadow: var(--shadow);
            padding: 40px;
            margin: 40px 0;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="white" opacity="0.9"/><path d="M0,50 L100,50 M50,0 L50,100" stroke="%23f5f7fa" stroke-width="2"/></svg>');
            background-size: 30px 30px;
        }
        
        .section-title {
            text-align: center;
            margin-bottom: 40px;
            color: var(--dark);
            position: relative;
            padding-bottom: 15px;
        }
        
        .section-title::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: var(--primary);
            border-radius: 2px;
        }
        
        .returns-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin-bottom: 40px;
        }
        
        .return-card {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 25px;
            transition: var(--transition);
            border-left: 4px solid var(--primary);
            position: relative;
            overflow: hidden;
        }
        
        .return-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .card-icon {
            width: 60px;
            height: 60px;
            background: var(--primary);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
            color: white;
            font-size: 24px;
        }
        
        .card-title {
            font-size: 1.3rem;
            margin-bottom: 15px;
            color: var(--dark);
        }
        
        .card-content {
            color: var(--gray);
            line-height: 1.7;
        }
        
        .note-box {
            background: #f0f4f8;
            border-left: 4px solid var(--primary);
            padding: 20px;
            margin: 30px 0;
            border-radius: 0 8px 8px 0;
        }
        
        .note-title {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            color: var(--primary-dark);
        }
        
        .process-steps {
            display: flex;
            justify-content: space-between;
            margin: 40px 0;
            position: relative;
        }
        
        .process-steps::before {
            content: '';
            position: absolute;
            top: 30px;
            left: 50px;
            right: 50px;
            height: 2px;
            background: var(--primary);
            z-index: 1;
        }
        
        .step {
            text-align: center;
            position: relative;
            z-index: 2;
            flex: 1;
        }
        
        .step-circle {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: var(--primary);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 15px;
            color: white;
            font-size: 24px;
            font-weight: bold;
            border: 4px solid white;
            box-shadow: var(--shadow);
        }
        
        .step-text {
            font-weight: 500;
            max-width: 200px;
            margin: 0 auto;
            color: var(--dark);
        }
        
        /* FAQ SECTION */
        .faq-section {
            margin-top: 60px;
        }
        
        .faq-container {
            background: white;
            border-radius: 15px;
            box-shadow: var(--shadow);
            padding: 40px;
            margin: 40px 0;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="white" opacity="0.9"/><path d="M0,50 L100,50 M50,0 L50,100" stroke="%23f5f7fa" stroke-width="2"/></svg>');
            background-size: 30px 30px;
        }
        
        .faq-item {
            margin-bottom: 20px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 3px 10px rgba(0,0,0,0.05);
            border: 1px solid #eaeaea;
        }
        
        .faq-question {
            padding: 20px 25px;
            background: #f8f9fa;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            font-weight: 600;
            color: var(--dark);
            transition: var(--transition);
        }
        
        .faq-question:hover {
            background: #e9ecef;
        }
        
        .faq-question i {
            transition: var(--transition);
            color: var(--primary);
        }
        
        .faq-answer {
            padding: 0 25px;
            max-height: 0;
            overflow: hidden;
            transition: var(--transition);
            color: var(--gray);
            line-height: 1.7;
        }
        
        .faq-item.active .faq-question {
            background: var(--primary);
            color: white;
        }
        
        .faq-item.active .faq-answer {
            padding: 20px 25px;
            max-height: 500px;
        }
        
        .faq-item.active .faq-question i {
            transform: rotate(180deg);
            color: white;
        }
        
        .contact-card {
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            border-radius: 15px;
            padding: 30px;
            text-align: center;
            color: white;
            margin-top: 40px;
            box-shadow: var(--shadow);
        }
        
        .contact-card h3 {
            font-size: 1.8rem;
            margin-bottom: 20px;
        }
        
        .contact-card p {
            margin-bottom: 25px;
            font-size: 1.1rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .contact-btn {
            background: white;
            color: var(--primary);
            font-weight: 600;
            padding: 12px 30px;
            border-radius: 30px;
            display: inline-block;
            transition: var(--transition);
        }
        
        .contact-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        /* Responsive */
        @media (max-width: 992px) {
            .returns-grid {
                grid-template-columns: 1fr;
            }
            
            .process-steps {
                flex-direction: column;
                gap: 40px;
            }
            
            .process-steps::before {
                display: none;
            }
        }
        
        @media (max-width: 768px) {
            .returns-container, .faq-container {
                padding: 25px 20px;
            }
        }
        
        /* Material Icons */
        .material-icons {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-right: 10px;
            font-size: 24px;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Geri Qaytarılma Section -->
        <div class="returns-container">
            <h1 class="section-title">Mərmər & Kafel Geri Qaytarılma Şərtləri</h1>
            
            <div class="returns-grid">
                <div class="return-card">
                    <div class="card-icon">
                        <i class="fas fa-ruler-combined"></i>
                    </div>
                    <h3 class="card-title">Ölçü Dəqiqliyi</h3>
                    <p class="card-content">Kəsilmiş və ya ölçüsünə görə hazırlanmış mərmər/kafel məhsulları yalnız istehsal xətası olduğu təqdirdə geri qaytarıla bilər. Standart ölçülü məhsullar üçün geri qaytarma mümkündür.</p>
                </div>
                
                <div class="return-card">
                    <div class="card-icon">
                        <i class="fas fa-box"></i>
                    </div>
                    <h3 class="card-title">Orijinal Qablaşdırma</h3>
                    <p class="card-content">Məhsul orijinal qablaşdırmasında, zədələnməmiş və istifadə edilməmiş şəkildə olmalıdır. Qoruyucu materiallar çıxarılmamalıdır.</p>
                </div>
                
                <div class="return-card">
                    <div class="card-icon">
                        <i class="fas fa-calendar-alt"></i>
                    </div>
                    <h3 class="card-title">Müddət</h3>
                    <p class="card-content">Alınan məhsulu 7 iş günü ərzində geri qaytara bilərsiniz. Xüsusi sifarişlə hazırlanan məhsullar üçün geri qaytarma müddəti 3 iş günüdür.</p>
                </div>
            </div>
            
            <div class="note-box">
                <div class="note-title">
                    <i class="fas fa-exclamation-circle"></i>
                    <h3>Xüsusi Qeydlər</h3>
                </div>
                <p>Kəsilmiş, kəşiyi hazırlanmış və ya montaj edilmiş mərmər/kafel məhsulları geri qaytarıla bilməz. Yalnız orijinal qablaşdırmasında və istifadə edilməmiş məhsullar geri qəbul edilir. Sifariş zamanı rəng seçimi müştərinin məsuliyyətindədir - rəng fərqliliyi əsasında geri qaytarma mümkün deyil.</p>
            </div>
            
            <h2 style="text-align: center; margin: 40px 0 30px; color: var(--dark);">Geri Qaytarma Prosesi</h2>
            
            <div class="process-steps">
                <div class="step">
                    <div class="step-circle">1</div>
                    <div class="step-text">Müştəri Xidmətləri ilə Əlaqə</div>
                </div>
                <div class="step">
                    <div class="step-circle">2</div>
                    <div class="step-text">Qaytarma Müraciətinin Təsdiqi</div>
                </div>
                <div class="step">
                    <div class="step-circle">3</div>
                    <div class="step-text">Məhsulun Geri Göndərilməsi</div>
                </div>
                <div class="step">
                    <div class="step-circle">4</div>
                    <div class="step-text">Yoxlama və Geri Ödəniş</div>
                </div>
            </div>
            
            <div class="contact-card">
                <h3>Hər Hansı Sualınız Var?</h3>
                <p>Mərmər və kafel məhsullarının geri qaytarılması ilə bağlı suallarınız üçün müştəri xidmətləri komandamız sizə kömək etməyə hazırdır</p>
                <a href="elaqe.html" class="contact-btn">
                    <i class="fas fa-phone-alt"></i> Əlaqə Saxlayın
                </a>
            </div>
        </div>
        
        <!-- FAQ Section -->
        <div class="faq-container">
            <h1 class="section-title">Mərmər & Kafel Satışı - Tez-tez Verilən Suallar</h1>
            
            <div class="faq-section">
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Kəsilmiş mərmər məhsulunu geri qaytara bilərəmmi?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>Xüsusi ölçülərə görə kəsilmiş mərmər məhsulları yalnız istehsal qüsuru olduqda geri qaytarıla bilər. Əgər məhsul müştəri tərəfindən təyin edilən ölçülərə uyğun hazırlanıbsa, geri qaytarma mümkün deyildir.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Kafel plitələrin rəngi kataloqdan fərqlidir - nə edim?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>Rəng fərqliliyi təbii materiallarda normal haldır. Biz sifarişdən əvvəl fiziki nümunə göstərməyi təklif edirik. Çatdırılmadan sonra rəng fərqi müşahidə edilərsə, məhsul istifadə edilmədiyi təqdirdə 48 saat ərzində geri qaytara bilərsiniz.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Məhsulda kiçik çat gördüm - nə etməliyəm?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>Çatdırılmadan dərhal sonra məhsulda qüsur aşkar etsəniz, 24 saat ərzində müştəri xidmətlərinə müraciət edin. Ekspert komandamız yoxlama aparacaq və lazım gələrsə məhsulu dəyişdirəcək.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Kafel plitələrin miqdarını səhv hesabladım - artıqları geri qaytara bilərəmmi?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>Orijinal qablaşdırmasında, zədələnməmiş və istifadə edilməmiş artıq plitələri 7 iş günü ərzində geri qaytara bilərsiniz. Qablaşdırma açılmışsa, geri qaytarma mümkün deyildir.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Mərmər məhsulunun səthi mənə uyğun deyil - dəyişdirmək mümkündürmü?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>Mərmər səthinin təbii naxışı hər parçada fərqlidir. Əgər sifariş zamanı konkret nümunə göstərilməyibsə, səth naxışına görə dəyişdirmə mümkün deyildir. Sifarişdən əvvəl fiziki nümunə seçməyinizi tövsiyə edirik.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span><i class="fas fa-question-circle"></i> Geri qaytarma zamanı çatdırılma haqqı geri qaytarılır?</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>İlkin çatdırılma haqqı geri qaytarılmır. Ancaq məhsulda istehsal qüsuru aşkar edilərsə, çatdırılma haqqı da daxil olmaqla bütün məbləğ geri qaytarılır. Məhsulu geri göndərmə xərcləri şirkətimiz tərəfindən ödənilir.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // FAQ Toggle functionality
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                // Close other open items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });
        
        // Simple animation for process steps
        const steps = document.querySelectorAll('.step');
        
        function animateSteps() {
            steps.forEach((step, index) => {
                setTimeout(() => {
                    step.style.opacity = '1';
                    step.style.transform = 'translateY(0)';
                }, index * 300);
            });
        }
        
        // Initialize step animation
        window.addEventListener('load', () => {
            steps.forEach(step => {
                step.style.opacity = '0';
                step.style.transform = 'translateY(20px)';
                step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            setTimeout(animateSteps, 500);
        });
    </script>
</body>
</html>