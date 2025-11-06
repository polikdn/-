document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('ageModal');
    const ageCheckbox = document.getElementById('ageCheckbox');
    const policyCheckbox = document.getElementById('policyCheckbox');
    const continueBtn = document.getElementById('continueBtn');
    const bag1 = document.getElementById('bag1');
    const bag2 = document.getElementById('bag2');

    // можно удалить след строки чтобы окно вылезало при каждом обновлении
    if (localStorage.getItem('ageVerified') === 'true') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'flex'; 
    }

    function checkCheckboxes() {
        if (ageCheckbox.checked && policyCheckbox.checked) {
            continueBtn.disabled = false;
        } else {
            continueBtn.disabled = true;
        }
    }

   
    if (ageCheckbox && policyCheckbox) {
        ageCheckbox.addEventListener('change', checkCheckboxes);
        policyCheckbox.addEventListener('change', checkCheckboxes);
    }

    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            if (modal) {
                modal.style.display = 'none';
            }
            localStorage.setItem('ageVerified', 'true');
        });
    }

    function toggleImages() {
        const isBag1Visible = bag1.style.opacity !== '0' && 
                             bag1.style.opacity !== '' && 
                             getComputedStyle(bag1).opacity !== '0';
        
        if (isBag1Visible) {
            bag1.style.opacity = '0';
            bag1.style.pointerEvents = 'none';
            bag2.style.opacity = '1';
            bag2.style.pointerEvents = 'auto';
        } else {
            bag1.style.opacity = '1';
            bag1.style.pointerEvents = 'auto';
            bag2.style.opacity = '0';
            bag2.style.pointerEvents = 'none';
        }
    }

    if (bag1 && bag2) {
        bag1.addEventListener('click', toggleImages);
        bag2.addEventListener('click', toggleImages);
    }
});





document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("autoPlayVideo");
  const section = document.querySelector(".rils");

  let userGesture = false; 
  let soundAllowed = false;

  video.muted = true;
  video.playsInline = true;

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  function enableSound() {
    if (!soundAllowed) return;
    video.muted = false;
    const promise = video.play();
    if (promise) {
      promise.catch(() => { video.muted = true; });
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
        if (userGesture && soundAllowed) enableSound();
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(section);

  function onUserGesture() {
    userGesture = true;
    soundAllowed = true;

    if (isInViewport(section)) enableSound();

    document.removeEventListener("click", onUserGesture);
    document.removeEventListener("touchstart", onUserGesture);
    document.removeEventListener("keydown", onUserGesture);
  }

  document.addEventListener("click", onUserGesture, { once: true });
  document.addEventListener("touchstart", onUserGesture, { once: true });
  document.addEventListener("keydown", onUserGesture, { once: true });

  video.play().catch(() => {});
});








const minusBtn = document.querySelector('.minus');
  const plusBtn = document.querySelector('.plus');
  const quantityEl = document.querySelector('.quantity');
  const priceEl = document.querySelector('.price');
  const totalEl = document.getElementById('total'); 

  const pricePerItem = 7800; 
  let quantity = 1;

  function updatePrice() {
    const total = pricePerItem * quantity;

    priceEl.textContent = total.toLocaleString('ru-RU') + ' р.';
    totalEl.textContent = total.toLocaleString('ru-RU') + ' р.';
    quantityEl.textContent = quantity;
  }

  plusBtn.addEventListener('click', () => {
    quantity++;
    updatePrice();
  });

  minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      updatePrice();
    }
  });

  updatePrice();

  const cityInput = document.querySelector('input[list="cities"]');
  const cityDisplay = document.getElementById('selectedCity');
  cityInput.addEventListener('input', () => {
    cityDisplay.textContent = cityInput.value || 'Москва';
  });






document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".order-form");
  const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[list]');
  const checkboxes = form.querySelectorAll('input[type="checkbox"]');
  const submitBtn = form.querySelector(".submit-btn");

  submitBtn.disabled = true;
  submitBtn.style.opacity = "0.6";
  submitBtn.style.cursor = "not-allowed";

  function validateForm() {
    let allFilled = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        allFilled = false;
      }
    });

    let allChecked = true;
    checkboxes.forEach(chk => {
      if (!chk.checked) {
        allChecked = false;
      }
    });

    if (allFilled && allChecked) {
      submitBtn.disabled = false;
      submitBtn.style.opacity = "1";
      submitBtn.style.cursor = "pointer";
    } else {
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.6";
      submitBtn.style.cursor = "not-allowed";
    }
  }

  inputs.forEach(input => input.addEventListener("input", validateForm));
  checkboxes.forEach(chk => chk.addEventListener("change", validateForm));

  form.addEventListener("submit", (e) => {
    if (submitBtn.disabled) {
      e.preventDefault();
    }
  });
});
