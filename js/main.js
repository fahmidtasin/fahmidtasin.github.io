/*
* Portfolio Scripts — Fahmid Shafath Tasin
* Based on Sunshine Responsive vCard Template (LMPixels)
* Refactored & Modernized: 2026
*/

(function($) {
    "use strict";

    var mobileQuery = window.matchMedia ? window.matchMedia('(max-width: 991px)') : null;

    function isMobileViewport() {
        return mobileQuery ? mobileQuery.matches : $(window).width() <= 991;
    }

    // Portfolio category filter (CSS Grid — rock-solid on hidden subpages & mobile)
    function portfolio_init() {
        var $grid = $('#portfolio_grid');
        var $filters = $('#portfolio_filters');
        var $countLabel = $('#portfolio-count');

        if (!$grid.length || !$filters.length) {
            return;
        }

        function applyFilter(group) {
            var visibleCount = 0;
            $grid.children('.project-card').each(function() {
                var $card = $(this);
                var groups = ($card.attr('data-groups') || '').split(/\s+/);
                var match = (group === 'all') || groups.indexOf(group) !== -1;

                if (match) {
                    $card.removeClass('is-hidden');
                    visibleCount += 1;
                } else {
                    $card.addClass('is-hidden');
                }
            });

            if ($countLabel.length) {
                $countLabel.text(
                    'Showing ' + visibleCount + (visibleCount === 1 ? ' project' : ' projects')
                );
            }
        }

        $filters.on('click', '.filter', function(e) {
            e.preventDefault();
            var $btn = $(this);
            var group = $btn.attr('data-group') || 'all';

            $filters.find('li').removeClass('active');
            $filters.find('.filter').removeClass('active').attr('aria-pressed', 'false');

            $btn.addClass('active').attr('aria-pressed', 'true');
            $btn.closest('li').addClass('active');

            applyFilter(group);
        });

        applyFilter('all');
    }

    // Mobile menu helpers (synced with CSS breakpoint max-width: 991px)
    function setMobileMenuOpen(isOpen) {
        var $nav = $('.site-nav');
        var $toggle = $('.menu-toggle');
        var $icon = $toggle.find('i');

        if (isOpen) {
            $nav.removeClass('mobile-menu-hide');
            $toggle.attr('aria-expanded', 'true');
            $icon.removeClass('fa-bars').addClass('fa-times');
        } else {
            $nav.addClass('mobile-menu-hide');
            $toggle.attr('aria-expanded', 'false');
            $icon.removeClass('fa-times').addClass('fa-bars');
        }
    }

    function mobileMenuHide() {
        if (isMobileViewport()) {
            setMobileMenuOpen(false);
        }
    }

    function fadeOutPreloader() {
        var $preloader = $('.preloader');
        if ($preloader.length && $preloader.is(':visible')) {
            $preloader.fadeOut(350);
        }
    }

    $(document).ready(function() {
        // Initialize Portfolio filter grid
        portfolio_init();

        // Mobile menu toggle
        $('.menu-toggle').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var currentlyHidden = $('.site-nav').hasClass('mobile-menu-hide');
            setMobileMenuOpen(currentlyHidden);
        });

        // Close mobile menu when tapping outside
        $(document).on('click', function(e) {
            if (isMobileViewport() && !$(e.target).closest('.site-nav, .menu-toggle').length) {
                setMobileMenuOpen(false);
            }
        });

        // Close mobile menu with Escape key
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape' && isMobileViewport() && !$('.site-nav').hasClass('mobile-menu-hide')) {
                setMobileMenuOpen(false);
            }
        });

        // Hide mobile menu on nav link click
        $('.site-main-menu').on('click', 'a', function() {
            mobileMenuHide();
        });

        // Testimonials Slider (only if present)
        if ($('.testimonials.owl-carousel').length && $.fn.owlCarousel) {
            $('.testimonials.owl-carousel').owlCarousel({
                nav: true,
                items: 1,
                loop: true,
                navText: false,
                margin: 10
            });
        }

        // Blog grid init (only if present)
        var $blogContainer = $('.blog-masonry');
        if ($blogContainer.length && $.fn.masonry && $.fn.imagesLoaded) {
            $blogContainer.imagesLoaded(function() {
                $blogContainer.masonry();
            });
            $(document).on('pt:pagechange', function(e, pageNum) {
                if (pageNum === 4) {
                    $blogContainer.masonry();
                }
            });
        }

        // Lightbox init (only if any .lightbox triggers exist)
        if ($('.lightbox').length && $.fn.magnificPopup) {
            $('.lightbox').magnificPopup({
                type: 'image',
                removalDelay: 300,
                mainClass: 'mfp-fade',
                image: {
                    titleSrc: 'title'
                },
                callbacks: {
                    markupParse: function(template, values, item) {
                        values.title = item.el.attr('title');
                    }
                }
            });
        }

        // Safety net so preloader never hangs on slow third-party resources
        setTimeout(fadeOutPreloader, 1200);
    });

    // Fade out preloader as soon as everything loads
    $(window).on('load', fadeOutPreloader);

    // Sync menu state on resize
    $(window).on('resize', function() {
        mobileMenuHide();
    });

})(jQuery);
