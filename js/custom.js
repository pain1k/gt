$(document).ready(function () {
  $('.services-item__right-top').on('click', function(){

    const $this = $(this).closest('.services-item');
    const $img = $this.find('.services-item__img');
    const $content = $this.find('.services-item__right-bottom');
    const isActive = $this.hasClass('active');

    if (isActive) {
      $this.removeClass('active');
      $content.slideUp(300);

      $img.animate({
        height: '80px',
        maxWidth: '50%'
      }, 300);
    } else {
      $('.services-item').removeClass('active');
      $('.services-item__right-bottom').slideUp(300);
      $('.services-item__img').animate({
        height: '80px',
        maxWidth: '50%'
      }, 0);

      $this.addClass('active');
      $content.slideDown(300);

      $img.animate({
        height: '100%',
        maxWidth: '100%'
      }, 300);
    }

  })
  $('.services-item__right-top').first().trigger('click');

  $('.technology-item').on('mouseenter', function(){
    $('.technology-item').removeClass('active');
    $(this).addClass('active');
    $(this).find('.technology-item__desc').slideDown(300);
  })
  $('.technology-item').on('mouseleave', function(){
    $(this).removeClass('active');
  })

  $('.faq-item__top').on('click', function(){
    let parent = $(this).closest('.faq-item');
    parent.toggleClass('opened');
    parent.find('.faq-item__answer').slideToggle(300);
  })


  $('.burger').on('click', function(){
    $(this).toggleClass('opened');
    $('.header').toggleClass('opened');
    $('html').toggleClass('no-scroll');
  })

  $('.header .menu__link').on('click', function() {
    close()
  });
  function close(){
    $('.burger').removeClass('opened');
    $('.header').removeClass('opened');
    $('html').removeClass('no-scroll');
  }

  function closeMobileHeader(val){
    if (val > 1200){
      close();
    }
  }

  $( window ).resize(function() {
    closeMobileHeader($(window).width())
    if ($(window).width() > 768) {

      $('.filter-checkbox input').on('change', function () {
        filterSlides();
      });

    }
  });

  $(document).on('click', function (e) {

    if (!$(e.target).closest('.portfolio-filter').length) {
      $('.portfolio-filter').removeClass('opened');
    }

  });


  let swiper;
  let originalSlides = [];


  $('.mySwiper .swiper-slide').each(function () {
    originalSlides.push($(this).prop('outerHTML'));
  });


  function initSwiper() {

    swiper = new Swiper('.mySwiper', {

      slidesPerView: 3,
      spaceBetween: 0,

      observer: true,
      observeParents: true,
      observeSlideChildren: true,

      navigation: {
        nextEl: '.portfolio-control--next',
        prevEl: '.portfolio-control--prev',
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 0,
        },
        500 : {
          slidesPerView: 2,
          spaceBetween: 0,
        },
        1025 : {
          slidesPerView: 3,
          spaceBetween: 0,
        }
      }
    });

  }


  function destroySwiper() {
    if (swiper) {
      swiper.destroy(true, true);
      swiper = null;
    }
  }


  function filterSlides() {

    let selected = $('.portfolio-filter input:checked')
        .not('.filter-all')
        .map(function () {
          return this.value;
        })
        .get();

    let filteredSlides = [];

    originalSlides.forEach(slideHTML => {

      let $slide = $(slideHTML);

      let typesAttr = $slide.attr('data-type') || '';

      let types = typesAttr.trim().split(/\s+/);

      if (selected.length === 0) {
        filteredSlides.push(slideHTML);
        return;
      }

      let match = selected.some(val => types.includes(val));

      if (match) {
        filteredSlides.push(slideHTML);
      }

    });

    destroySwiper();

    $('.mySwiper .swiper-wrapper').html(filteredSlides.join(''));

    requestAnimationFrame(() => {

      initSwiper();

      swiper.update();

      swiper.slideTo(0, 0);

    });
  }


  initSwiper();

  function updateFilterState() {

    let checkedCount = $('.filter-checkbox input:not(.filter-all):checked').length;

    $('.portfolio-filter').toggleClass('checked', checkedCount > 0);

  }


  $('.filter-all').on('change', function () {

    let isChecked = $(this).is(':checked');

    let column = $(this).closest('.filter-column');

    column.find('input[type="checkbox"]')
        .not(this)
        .prop('checked', isChecked);

    updateFilterState();

  });


  $('.filter-column input[type="checkbox"]:not(.filter-all)').on('change', function () {

    let column = $(this).closest('.filter-column');

    let allCheckbox = column.find('.filter-all');

    let items = column.find('input[type="checkbox"]:not(.filter-all)');

    let checkedItems = items.filter(':checked');

    allCheckbox.prop(
        'checked',
        items.length === checkedItems.length
    );

    updateFilterState();

  });


  $('.filter-toggle').on('click', function (e) {

    e.stopPropagation();

    $('.portfolio-filter').toggleClass('opened');

  });


  $(document).on('click', function (e) {

    if (!$(e.target).closest('.portfolio-filter').length) {
      $('.portfolio-filter').removeClass('opened');
    }

  });

  $('.filter-close').on('click', function () {

    $('.portfolio-filter').removeClass('opened');

  });
  $('.filter-apply').on('click', function () {

    filterSlides();

    $('.portfolio-filter').removeClass('opened');

  });

  const $btnUp = $('.btn-up');


  $(window).on('scroll', function () {

    if ($(window).scrollTop() > 700) {
      $btnUp.removeClass('hidden');
    } else {
      $btnUp.addClass('hidden');
    }

  });


  $btnUp.on('click', function () {

    $('html, body').animate({
      scrollTop: 0
    }, 300);

  });


});
