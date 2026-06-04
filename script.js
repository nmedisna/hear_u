// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  mobileToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileToggle.classList.remove('active');
  });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// ===== COUNTER ANIMATION =====
function formatNumber(num) {
  if (num >= 1e9) return (num / 1e9).toFixed(1).replace('.0', '') + ' млрд';
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace('.0', '') + ' млн';
  if (num >= 1e3) {
    const formatted = num.toLocaleString('ru-RU');
    return formatted;
  }
  return num.toString();
}

function animateCounter(element, target) {
  const duration = 2000;
  const start = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    if (target >= 10000) {
      element.textContent = 'до ' + formatNumber(current);
    } else if (target >= 1e9) {
      element.textContent = formatNumber(current);
    } else {
      element.textContent = formatNumber(current) + '+';
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (target >= 1e9) {
        element.textContent = '1,5 млрд';
      } else if (target >= 10000) {
        element.textContent = 'до ' + formatNumber(target);
      } else {
        element.textContent = formatNumber(target) + '+';
      }
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.stat-number[data-target]');
      counters.forEach((counter, i) => {
        setTimeout(() => {
          animateCounter(counter, parseInt(counter.dataset.target));
        }, i * 200);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) counterObserver.observe(statsGrid);

// ===== CHART.JS CONFIG =====
const brandColor = '#0e01e8';
const brandLight = '#4d3fff';
const chartColors = ['#0e01e8', '#4d3fff', '#7c6fff', '#a89dff', '#d0caff'];
const chartColorsAlt = ['#0e01e8', '#22c55e', '#eab308', '#a89dff'];

Chart.defaults.color = '#a0a0b0';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyle = 'rectRounded';
Chart.defaults.plugins.legend.labels.padding = 16;

// Shared doughnut options
const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '65%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        font: { size: 11, weight: '500' },
        padding: 12
      }
    }
  },
  animation: {
    animateRotate: true,
    duration: 1200,
    easing: 'easeOutQuart'
  }
};

// Tools chart
const toolsCtx = document.getElementById('toolsChart');
if (toolsCtx) {
  new Chart(toolsCtx, {
    type: 'doughnut',
    data: {
      labels: ['ChatGPT (11)', 'Google (5)', 'YouTube (1)', 'Другие (5)'],
      datasets: [{
        data: [11, 5, 1, 5],
        backgroundColor: chartColors,
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: doughnutOptions
  });
}

// Perception chart
const perceptionCtx = document.getElementById('perceptionChart');
if (perceptionCtx) {
  new Chart(perceptionCtx, {
    type: 'doughnut',
    data: {
      labels: ['Объяснения (14)', 'Жесты (6)', 'Видео + текст (4)', 'Чтение (2)'],
      datasets: [{
        data: [14, 6, 4, 2],
        backgroundColor: chartColors,
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: doughnutOptions
  });
}

// Subjects chart (bar)
const subjectsCtx = document.getElementById('subjectsChart');
if (subjectsCtx) {
  new Chart(subjectsCtx, {
    type: 'bar',
    data: {
      labels: ['Физика', 'Химия', 'Алгебра', 'Геометрия'],
      datasets: [{
        data: [11, 9, 7, 6],
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return brandColor;
          const gradient = canvasCtx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, brandColor);
          gradient.addColorStop(1, brandLight);
          return gradient;
        },
        borderWidth: 0,
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            font: { size: 11, weight: '500' }
          }
        },
        y: {
          grid: {
            color: 'rgba(255,255,255,0.04)',
            drawBorder: false
          },
          border: { display: false },
          ticks: {
            stepSize: 3,
            font: { size: 11 }
          },
          beginAtZero: true
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  });
}

// Format chart
const formatCtx = document.getElementById('formatChart');
if (formatCtx) {
  new Chart(formatCtx, {
    type: 'doughnut',
    data: {
      labels: ['Видео + текст (9)', 'Жесты (4)', 'Текст (4)'],
      datasets: [{
        data: [9, 4, 4],
        backgroundColor: [chartColors[0], chartColors[1], chartColors[2]],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: doughnutOptions
  });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
