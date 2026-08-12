// slickのスライダー設定// 
$(document).ready(function () {
    $('.container').slick({
        dots: true,
        arrows: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 3,
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.querySelector('.btn');
    const headerNav = document.querySelector('.header-nav');

    // ハンバーガーボタンがクリックされた時の処理
    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        headerNav.classList.toggle('is-open');
    });

    // メニューリンクがクリックされた時にメニューを閉じる処理
    const navLinks = document.querySelectorAll('.header-nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            headerNav.classList.remove('is-open');
        });
    });
});

// ハンバーガーメニューの開閉
$('.hamburger-menu-button').on('click', function () {
    $(this).toggleClass('is-active'); // ボタン自体のXアニメーション
    $('.nav-links-wrapper').toggleClass('is-open'); // モバイルメニューの表示/非表示

    // メニューが開いているときはbodyのスクロールを固定、閉じているときは解除
    if ($('.nav-links-wrapper').hasClass('is-open')) {
        $('body').css('overflow', 'hidden');
    } else {
        $('body').css('overflow', '');
    }
});

// モバイルメニュー内のリンクをクリックしたらメニューを閉じる
$('.nav-links-wrapper .nav-link, .nav-links-wrapper .nav-button').on('click', function () {
    if ($('.nav-links-wrapper').hasClass('is-open')) {
        $('.hamburger-menu-button').removeClass('is-active');
        $('.nav-links-wrapper').removeClass('is-open');
        $('body').css('overflow', ''); // スクロール固定解除
    }
});


$(document).ready(function () {

    $('.header-title.js-fade-in').fadeIn(1500);
    $('.header-subtitle.js-fade-in').delay(500).fadeIn(1500);

    // セクションがビューポートに入った時にアニメーションを開始
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = $(entry.target);

                // 各クラスに応じたアニメーションを実行
                if (target.hasClass('js-fade-in')) {
                    target.css({ opacity: 0 }).animate({ opacity: 1 }, 1000);
                } else if (target.hasClass('js-float-up')) {
                    target.css({ opacity: 0, top: '50px', position: 'relative' }).animate({ opacity: 1, top: '0px' }, 1000);
                } else if (target.hasClass('js-slide-in-left')) {
                    target.css({ opacity: 0, left: '-100px', position: 'relative' }).animate({ opacity: 1, left: '0px' }, 1000);
                } else if (target.hasClass('js-slide-in-right')) {
                    target.css({ opacity: 0, right: '-100px', position: 'relative' }).animate({ opacity: 1, right: '0px' }, 1000);
                } else if (target.hasClass('js-slide-fade-up')) {
                    // event-cardなどの要素に対して少しだけ上からフェードイン
                    target.css({ opacity: 0, top: '30px', position: 'relative' }).animate({ opacity: 1, top: '0px' }, 800);
                }

                // 一度アニメーションしたら監視を停止
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 動かす要素に監視を適用
    const animationSelectors = [
        '.js-float-up',
        '.js-slide-in-left',
        '.js-slide-in-right',
        '.js-slide-fade-up'
    ].join(',');

    $(animationSelectors).each(function () {
        // Slickスライダーのクローン要素を除外して監視
        if (!$(this).hasClass('slick-cloned')) {
            observer.observe(this);
        }
    });
});