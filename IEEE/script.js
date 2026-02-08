document.addEventListener('DOMContentLoaded', function () {
	// set current year
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	// mobile nav toggle
	const navToggle = document.getElementById('navToggle');
	const navList = document.querySelector('.nav-list');
	if (navToggle && navList) {
		navToggle.addEventListener('click', function () {
			navList.classList.toggle('open');
		});
	}

	// smooth scroll for anchor links
	document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
		anchor.addEventListener('click', function (e) {
			const targetId = this.getAttribute('href');
			if (targetId.length > 1 && document.querySelector(targetId)) {
				e.preventDefault();
				document.querySelector(targetId).scrollIntoView({ behavior: 'smooth', block: 'start' });
				// close mobile nav if open
				if (navList && navList.classList.contains('open')) navList.classList.remove('open');
			}
		});
	});

	// contact form handling (client-side only)
	const form = document.getElementById('contactForm');
	const formMessage = document.getElementById('formMessage');
	if (form) {
		form.addEventListener('submit', function (ev) {
			ev.preventDefault();
			const name = (document.getElementById('name')||{}).value || '';
			const email = (document.getElementById('email')||{}).value || '';
			const message = (document.getElementById('message')||{}).value || '';

			// simple validation
			if (!name.trim() || !email.trim() || !message.trim()) {
				showMessage('Please fill in all required fields.', 'error');
				return;
			}
			if (!validateEmail(email)) {
				showMessage('Please enter a valid email address.', 'error');
				return;
			}

			// emulate sending: show success and reset
			showMessage('Thanks! Your message has been received. We will contact you soon.', 'success');
			form.reset();
		});
	}

			// events tabs (upcoming / ongoing / past)
			const tabButtons = document.querySelectorAll('.tab-btn');
			const eventsList = document.getElementById('eventsList');
			if (tabButtons && eventsList) {
				tabButtons.forEach(btn => {
					btn.addEventListener('click', () => {
						tabButtons.forEach(b=>b.classList.remove('active'));
						btn.classList.add('active');
						const filter = btn.getAttribute('data-filter');
						Array.from(eventsList.querySelectorAll('.event')).forEach(ev => {
							ev.style.display = ev.getAttribute('data-status') === filter ? '' : 'none';
						});
					});
				});
				// initialize to upcoming
				const first = document.querySelector('.tab-btn[data-filter="upcoming"]');
				if (first) first.click();
			}

	function showMessage(text, type) {
		if (!formMessage) return;
		formMessage.textContent = text;
		formMessage.style.color = type === 'error' ? '#b91c1c' : '#065f46';
		setTimeout(() => { formMessage.textContent = ''; }, 7000);
	}

	function validateEmail(email) {
		// simple RFC-like check
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}
});

