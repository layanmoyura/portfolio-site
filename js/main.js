(function ($) {
    "use strict";

    // 1. Hide Loader
    var hideLoader = function () {
        setTimeout(function () {
            var $loader = $('#loader');
            if ($loader.length > 0) {
                $loader.removeClass('show');
            }
        }, 120);
    };
    $(window).on('load', hideLoader);
    // Fallback safety timeout
    setTimeout(hideLoader, 1500);

    // 2. GSAP 3 + ScrollTrigger Motion Controller (respects prefers-reduced-motion)
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

    if (hasGsap && !prefersReducedMotion) {
        gsap.registerPlugin(ScrollTrigger);

        var mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', function () {
            // 2a. Scrubbed top scroll progress hairline
            if (document.querySelector('.scroll-progress-bar')) {
                gsap.to('.scroll-progress-bar', {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: document.body,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 0.15
                    }
                });
            }

            // 2b. Above-the-fold entrance
            var heroTargets = gsap.utils.toArray(
                '.profile-card, .floating-dock-wrapper, .hero-intro-pill, .hero-giant-title, .hero-statement, .typed-wrapper, .stat-card'
            );
            if (heroTargets.length) {
                gsap.from(heroTargets, {
                    opacity: 0,
                    y: 10,
                    duration: 0.45,
                    stagger: 0.05,
                    ease: 'power3.out',
                    delay: 0.14,
                    clearProps: 'transform,opacity'
                });
            }

            // 2c. Hero stat counter tween (preserves "+" suffix)
            gsap.utils.toArray('.stat-num').forEach(function (el) {
                var raw = el.textContent.trim();
                var match = raw.match(/^(\d+)(\+?)$/);
                if (!match) return;
                var target = parseInt(match[1], 10);
                var suffix = match[2] || '';
                var counter = { val: 0 };
                gsap.to(counter, {
                    val: target,
                    duration: 0.75,
                    delay: 0.28,
                    ease: 'power2.out',
                    onUpdate: function () {
                        el.textContent = Math.round(counter.val) + suffix;
                    }
                });
            });

            // 2d. Section header staggered reveals
            gsap.utils.toArray('.sawad-section-header').forEach(function (header) {
                var headerParts = header.querySelectorAll('.section-tag, h2');
                if (!headerParts.length) return;
                gsap.from(headerParts, {
                    opacity: 0,
                    y: 14,
                    duration: 0.45,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: header,
                        start: 'top 88%',
                        once: true
                    }
                });
            });

            // 2e. Batched scroll reveals for section cards + inner chip cascade
            var revealSelectors = '.project-card, .experience-card, .tool-card, .article-card, .contact-card';
            var revealEls = gsap.utils.toArray(revealSelectors);
            if (revealEls.length) {
                gsap.set(revealEls, { opacity: 0, y: 16 });
                ScrollTrigger.batch(revealEls, {
                    start: 'top 88%',
                    once: true,
                    onEnter: function (batch) {
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.45,
                            stagger: 0.06,
                            ease: 'power3.out',
                            overwrite: true,
                            clearProps: 'transform,opacity'
                        });

                        batch.forEach(function (card) {
                            var chips = card.querySelectorAll('.tech-tag, .exp-skill-chip');
                            if (chips.length) {
                                gsap.fromTo(
                                    chips,
                                    { opacity: 0, y: 6 },
                                    {
                                        opacity: 1,
                                        y: 0,
                                        duration: 0.28,
                                        stagger: 0.025,
                                        delay: 0.12,
                                        ease: 'power2.out',
                                        clearProps: 'transform,opacity'
                                    }
                                );
                            }
                        });
                    }
                });
            }

            // 2f. Tactile press feedback for buttons & icon actions
            gsap.utils.toArray('.btn-lime, .btn-outline-sawad, .action-icon-btn, .social-btn').forEach(function (btn) {
                btn.addEventListener('pointerdown', function () {
                    gsap.to(btn, { scale: 0.97, duration: 0.12, ease: 'power2.out' });
                });
                var resetBtn = function () {
                    gsap.to(btn, { scale: 1, duration: 0.16, ease: 'power2.out', clearProps: 'transform' });
                };
                btn.addEventListener('pointerup', resetBtn);
                btn.addEventListener('pointerleave', resetBtn);
            });
        });

        // 2g. 60fps quickTo pointer tilt + media depth on desktop hover devices
        mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', function () {
            gsap.utils.toArray('.project-card, .article-card, .tool-card').forEach(function (card) {
                var rotXTo = gsap.quickTo(card, 'rotateX', { duration: 0.3, ease: 'power3.out' });
                var rotYTo = gsap.quickTo(card, 'rotateY', { duration: 0.3, ease: 'power3.out' });
                var yTo = gsap.quickTo(card, 'y', { duration: 0.3, ease: 'power3.out' });
                var mediaImg = card.querySelector('.project-img-wrap:not(.is-banner) img, .article-img-wrap:not(.is-ieee-shot) img');

                card.addEventListener('pointermove', function (e) {
                    var rect = card.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;
                    var nx = (e.clientX - rect.left) / rect.width - 0.5;
                    var ny = (e.clientY - rect.top) / rect.height - 0.5;
                    gsap.set(card, { transformPerspective: 900 });
                    rotYTo(nx * 5);
                    rotXTo(-ny * 5);
                    yTo(-3);
                });

                card.addEventListener('pointerenter', function () {
                    if (mediaImg) {
                        gsap.to(mediaImg, { scale: 1.03, duration: 0.35, ease: 'power3.out' });
                    }
                });

                card.addEventListener('pointerleave', function () {
                    rotXTo(0);
                    rotYTo(0);
                    yTo(0);
                    if (mediaImg) {
                        gsap.to(mediaImg, { scale: 1, duration: 0.35, ease: 'power3.out' });
                    }
                });
            });
        });
    }

    // 3. Back to Top Button
    var $backToTop = $('.back-to-top');
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) {
            $backToTop.fadeIn(250);
        } else {
            $backToTop.fadeOut(250);
        }
    });

    $backToTop.on('click', function (e) {
        e.preventDefault();
        $('html, body').stop().animate({ scrollTop: 0 }, 700, 'easeInOutExpo');
        return false;
    });

    // Helper: Scroll active dock link into view on mobile
    var centerActiveDockLink = function ($activeLink) {
        if (!$activeLink || !$activeLink.length) return;
        var dockEl = document.querySelector('.floating-dock');
        if (dockEl && dockEl.scrollWidth > dockEl.clientWidth) {
            var el = $activeLink[0];
            var targetScrollLeft = el.offsetLeft - (dockEl.clientWidth / 2) + (el.clientWidth / 2);
            dockEl.scrollTo({
                left: Math.max(0, targetScrollLeft),
                behavior: 'smooth'
            });
        }
    };

    // 4. Smooth Scrolling for Navigation Dock and Anchor Links
    var isSmoothScrolling = false;

    $('a[href^="#"]').on('click', function (event) {
        var targetHash = this.hash;
        if (!targetHash || targetHash === '#') return;

        var $target = $(targetHash);
        if ($target.length) {
            event.preventDefault();

            var offset = window.innerWidth <= 1080 ? 20 : 40;
            var targetTop = Math.max(0, $target.offset().top - offset);

            if ($(this).hasClass('dock-link')) {
                $('.dock-link').removeClass('active');
                $(this).addClass('active');
                centerActiveDockLink($(this));
            }

            isSmoothScrolling = true;
            $('html, body').stop().animate({
                scrollTop: targetTop
            }, 700, 'easeInOutExpo', function () {
                isSmoothScrolling = false;
            });
        }
    });

    // 5. ScrollSpy for Floating Dock
    var $sections = $('section[id]');
    var $dockLinks = $('.dock-link');

    $(window).on('scroll', function () {
        if (isSmoothScrolling || !$sections.length || !$dockLinks.length) return;

        var scrollTop = $(this).scrollTop();
        var windowHeight = $(window).height();
        var docHeight = $(document).height();

        // If user scrolled to the bottom of the page, activate contact
        if (scrollTop + windowHeight >= docHeight - 60) {
            var $contactLink = $('.dock-link[href="#contact"]');
            if (!$contactLink.hasClass('active')) {
                $dockLinks.removeClass('active');
                $contactLink.addClass('active');
                centerActiveDockLink($contactLink);
            }
            return;
        }

        var scrollPos = scrollTop + (window.innerWidth <= 1080 ? 100 : 160);
        var currentSectionId = '';

        $sections.each(function () {
            var sectionTop = $(this).offset().top;
            var sectionBottom = sectionTop + $(this).outerHeight();
            var id = $(this).attr('id');

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                currentSectionId = id;
            }
        });

        if (currentSectionId) {
            var $activeLink = $('.dock-link[href="#' + currentSectionId + '"]');
            if ($activeLink.length && !$activeLink.hasClass('active')) {
                $dockLinks.removeClass('active');
                $activeLink.addClass('active');
                centerActiveDockLink($activeLink);
            }
        }
    });

    // 6. Typed.js Dynamic Role Typing
    var $typedTarget = $('.typed-text-target');
    if ($typedTarget.length && typeof Typed !== 'undefined') {
        var typedStrings = [
            "Full Stack Software Engineer",
            "AI Coding Specialist (Google Antigravity & OpenAI Codex)",
            "Cloud & DevOps Architecture (.NET, Angular, AWS)"
        ];

        new Typed('.typed-text-target', {
            strings: typedStrings,
            typeSpeed: 55,
            backSpeed: 30,
            backDelay: 1600,
            smartBackspace: true,
            loop: true
        });
    }

    // 7. Portfolio Flex Grid Filter (GSAP-powered with graceful fallback)
    var handleFilter = function ($btn) {
        $('#portfolio-filter li')
            .removeClass('filter-active')
            .attr('aria-selected', 'false');

        $btn.addClass('filter-active').attr('aria-selected', 'true');
        var filterValue = $btn.attr('data-filter');

        var $items = $('.portfolio-item');
        var matched = [];

        $items.each(function () {
            var $item = $(this);
            var isMatch = (filterValue === '*' || !filterValue) || $item.is(filterValue);
            if (isMatch) {
                $item.css('display', 'flex');
                matched.push(this);
            } else {
                $item.css('display', 'none');
            }
        });

        if (hasGsap && !prefersReducedMotion && matched.length) {
            gsap.fromTo(
                matched,
                { opacity: 0, y: 8 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.24,
                    stagger: 0.03,
                    ease: 'power3.out',
                    overwrite: true,
                    clearProps: 'transform,opacity',
                    onComplete: function () {
                        ScrollTrigger.refresh();
                    }
                }
            );
        } else {
            $(matched).css('opacity', 1);
            if (hasGsap) {
                ScrollTrigger.refresh();
            }
        }
    };

    $('#portfolio-filter li').on('click', function () {
        handleFilter($(this));
    });

    $('#portfolio-filter li').on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleFilter($(this));
        }
    });


    // ==========================================================================
    // 8. BERSERK THEME CONTROLLER & ECLIPSE EMBERS ENGINE
    // ==========================================================================

    // Metallic Sword Resonant Chime (Dragon Slayer Clang via Web Audio API)
    var playDragonslayerClang = function () {
        try {
            var AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            var ctx = new AudioContext();
            if (ctx.state === 'suspended') {
                ctx.resume();
            }
            var now = ctx.currentTime;

            // Deep iron blade impact
            var oscBass = ctx.createOscillator();
            var gainBass = ctx.createGain();
            oscBass.type = 'triangle';
            oscBass.frequency.setValueAtTime(130, now);
            oscBass.frequency.exponentialRampToValueAtTime(40, now + 0.45);
            gainBass.gain.setValueAtTime(0.25, now);
            gainBass.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
            oscBass.connect(gainBass);
            gainBass.connect(ctx.destination);
            oscBass.start(now);
            oscBass.stop(now + 0.5);

            // Shimmering high-frequency harmonics of heavy steel
            var bladePitches = [680, 1140, 1850, 2900];
            bladePitches.forEach(function (freq, i) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);
                var amp = 0.1 / (i + 1);
                gain.gain.setValueAtTime(amp, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7 + i * 0.15);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 1.0);
            });
        } catch (e) {
            // Audio policy / unavailable - fail silently
        }
    };

    // Ambient Floating Crimson Embers (Canvas Engine)
    var embersAnimationId = null;
    var embersCanvas = document.getElementById('berserk-canvas');
    var embersCtx = embersCanvas ? embersCanvas.getContext('2d') : null;
    var emberParticles = [];

    var resizeEmbers = function () {
        if (!embersCanvas) return;
        embersCanvas.width = window.innerWidth;
        embersCanvas.height = window.innerHeight;
    };

    var createEmber = function (w, h, initial) {
        return {
            x: Math.random() * w,
            y: initial ? Math.random() * h : h + Math.random() * 20,
            radius: Math.random() * 2.2 + 0.8,
            speedY: Math.random() * 0.9 + 0.4,
            speedX: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.6 + 0.3,
            fadeSpeed: Math.random() * 0.003 + 0.001,
            sway: Math.random() * 2,
            swaySpeed: Math.random() * 0.02 + 0.01
        };
    };

    var updateAndDrawEmbers = function () {
        if (!embersCtx || !embersCanvas) return;
        var w = embersCanvas.width;
        var h = embersCanvas.height;
        embersCtx.clearRect(0, 0, w, h);

        for (var i = 0; i < emberParticles.length; i++) {
            var p = emberParticles[i];
            p.y -= p.speedY;
            p.sway += p.swaySpeed;
            p.x += Math.sin(p.sway) * 0.4 + p.speedX;
            p.opacity -= p.fadeSpeed;

            if (p.y < -10 || p.opacity <= 0) {
                emberParticles[i] = createEmber(w, h, false);
                continue;
            }

            embersCtx.beginPath();
            embersCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            embersCtx.fillStyle = 'rgba(230, 40, 59, ' + Math.max(0, p.opacity) + ')';
            embersCtx.shadowBlur = 8;
            embersCtx.shadowColor = 'rgba(255, 60, 80, 0.8)';
            embersCtx.fill();
        }

        embersAnimationId = requestAnimationFrame(updateAndDrawEmbers);
    };

    var startEmbers = function () {
        if (!embersCanvas || embersAnimationId) return;
        resizeEmbers();
        emberParticles = [];
        var count = window.innerWidth < 768 ? 16 : 30;
        for (var i = 0; i < count; i++) {
            emberParticles.push(createEmber(embersCanvas.width, embersCanvas.height, true));
        }
        window.addEventListener('resize', resizeEmbers);
        embersAnimationId = requestAnimationFrame(updateAndDrawEmbers);
    };

    var stopEmbers = function () {
        if (embersAnimationId) {
            cancelAnimationFrame(embersAnimationId);
            embersAnimationId = null;
        }
        if (embersCtx && embersCanvas) {
            embersCtx.clearRect(0, 0, embersCanvas.width, embersCanvas.height);
        }
        window.removeEventListener('resize', resizeEmbers);
    };

    // Berserk Theme Toggle Handler
    var $berserkToggle = $('#berserk-toggle');
    var $dockBerserkText = $('.dock-berserk-text');
    // Ensure clean workbench theme on load
    $('body').removeClass('berserk-mode');
    stopEmbers();

})(jQuery);
