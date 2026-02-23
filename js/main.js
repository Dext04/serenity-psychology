/* ============================================
   Psychology Practice - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll Animations (IntersectionObserver) ---
  const animElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    animElements.forEach(el => observer.observe(el));
  }

  // --- Header scroll effect ---
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Mobile menu toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      if (navLinks.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });
  }

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      // Close all
      faqItems.forEach(i => i.classList.remove('active'));
      // Toggle current
      if (!wasActive) item.classList.add('active');
    });
  });

  // --- Test Filters (testing.html) ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const testCards = document.querySelectorAll('.test-card');
  const testSearch = document.querySelector('#testSearch');

  function filterTests() {
    const activeFilter = document.querySelector('.filter-btn.active');
    const category = activeFilter ? activeFilter.dataset.category : 'all';
    const searchTerm = testSearch ? testSearch.value.toLowerCase().trim() : '';

    testCards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardText = card.textContent.toLowerCase();
      const matchesCategory = category === 'all' || cardCategory === category;
      const matchesSearch = !searchTerm || cardText.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        card.style.display = '';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterTests();
    });
  });

  if (testSearch) {
    testSearch.addEventListener('input', filterTests);
  }

  // --- Booking Calendar (contact.html) ---
  const calendarGrid = document.querySelector('.calendar-grid');
  const calendarTitle = document.querySelector('.calendar-title');
  const prevBtn = document.querySelector('.cal-prev');
  const nextBtn = document.querySelector('.cal-next');
  const selectedDateInput = document.querySelector('#selectedDate');

  if (calendarGrid && calendarTitle) {
    let currentDate = new Date();
    let selectedDay = null;

    function renderCalendar(date) {
      const year = date.getFullYear();
      const month = date.getMonth();
      const today = new Date();
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

      calendarTitle.textContent = `${monthNames[month]} ${year}`;
      calendarGrid.innerHTML = '';

      // Empty cells for days before month starts
      const startDay = firstDay === 0 ? 6 : firstDay - 1; // Monday start
      for (let i = 0; i < startDay; i++) {
        const empty = document.createElement('button');
        empty.className = 'calendar-day empty';
        empty.disabled = true;
        calendarGrid.appendChild(empty);
      }

      // Day cells
      for (let day = 1; day <= daysInMonth; day++) {
        const btn = document.createElement('button');
        btn.className = 'calendar-day';
        btn.textContent = day;

        const cellDate = new Date(year, month, day);
        // Disable past dates
        if (cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
          btn.classList.add('disabled');
          btn.disabled = true;
        }
        // Disable Sundays
        if (cellDate.getDay() === 0) {
          btn.classList.add('disabled');
          btn.disabled = true;
        }
        // Mark today
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
          btn.classList.add('today');
        }
        // Selected
        if (selectedDay && day === selectedDay.getDate() && month === selectedDay.getMonth() && year === selectedDay.getFullYear()) {
          btn.classList.add('selected');
        }

        btn.addEventListener('click', () => {
          document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
          btn.classList.add('selected');
          selectedDay = new Date(year, month, day);
          if (selectedDateInput) {
            selectedDateInput.value = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          }
        });

        calendarGrid.appendChild(btn);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
      });
    }

    renderCalendar(currentDate);
  }

  // --- Payment method selection ---
  const paymentMethods = document.querySelectorAll('.payment-method');
  paymentMethods.forEach(method => {
    method.addEventListener('click', () => {
      paymentMethods.forEach(m => m.classList.remove('selected'));
      method.classList.add('selected');
    });
  });

  // --- Contact form submission (simulated) ---
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Simple validation
      if (!data.name || !data.email) {
        alert('Please fill in the required fields.');
        return;
      }

      // Show success message
      const btn = contactForm.querySelector('.btn-submit');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = '#6a9a6a';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // --- Active nav link highlight ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a:not(.header-cta)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

});
