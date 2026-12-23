(function () {
  'use strict';

  /* ========== 滚动淡入 ========== */
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('show');
    });
  }

  /* ========== 数字滚动 ========== */
  var statNums = document.querySelectorAll('.stat-num');
  var statsSection = document.querySelector('.stats');
  var counted = false;

  function animateNumber(el, target, duration) {
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  function startCounting() {
    if (counted) return;
    counted = true;
    statNums.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      animateNumber(el, target, 1600);
    });
  }

  if (statsSection && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          startCounting();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  } else {
    startCounting();
  }
})();
/* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

