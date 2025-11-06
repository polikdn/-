document.addEventListener("DOMContentLoaded", () => {
  const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
  const paymentOptions = document.querySelectorAll('input[name="payment"]');
  const submitBtn = document.querySelector('.submit-btn');

  // Элементы для экспресс-доставки
  const deliveryExpressRadio = document.getElementById('delivery-express');
  const expressAddressContainer = document.getElementById('express-address-container');
  const addressInput = document.getElementById('address');

  // Элементы для СДЭК
  const deliveryCdekRadio = document.getElementById('delivery-cdek');
  const cdekWidgetContainer = document.getElementById('cdek-widget-container');
  const openMapBtn = document.getElementById('openCdekMapBtn');
  const cdekAddressDisplay = document.getElementById('cdekAddressDisplay');
  const cdekFullAddress = document.getElementById('cdekFullAddress');
  const cdekWorkHours = document.getElementById('cdekWorkHours');
  const cdekPhone = document.getElementById('cdekPhone');
  const cdekPointCode = document.getElementById('cdekPointCode');
  const cdekAddressInput = document.getElementById('cdekAddressInput');
  const cdekCity = document.getElementById('cdekCity');

  // Элементы модального окна
  const cdekModal = document.getElementById('cdek-widget-modal');
  const closeModal = document.querySelector('.close-modal');
  const mapContainer = document.getElementById('cdek-map-container');

  // Настройки СДЭК (замените на ваши реальные данные)
  const CDEK_CONFIG = {
    account: 'u7YGLKUOSgScLOUmk5F7WTBN7nX5CGkd',
    securePassword: 'wqoKWIRIFyq8fuNjrxLN18vzwO04exDW',
    defaultCity: 'Москва'
  };

  let cdekWidget = null;

  function checkForm() {
    const deliverySelected = [...deliveryOptions].some(opt => opt.checked);
    const paymentSelected = [...paymentOptions].some(opt => opt.checked);
    
    let addressFilled = false;
    
    if (deliveryExpressRadio.checked) {
      addressFilled = addressInput.value.trim() !== '';
    } else if (deliveryCdekRadio.checked) {
      addressFilled = cdekPointCode.value.trim() !== '';
    }
    
    if (deliverySelected && paymentSelected && addressFilled) {
      submitBtn.disabled = false;
      submitBtn.classList.add('active');
    } else {
      submitBtn.disabled = true;
      submitBtn.classList.remove('active');
    }
  }

  // Инициализация виджета СДЭК
  function initCdekWidget() {
    if (window.CDEKWidget) {
      cdekWidget = new window.CDEKWidget({
        popup: false,
        defaultCity: CDEK_CONFIG.defaultCity,
        country: 'Россия',
        choose: true,
        apikey: 'u7YGLKUOSgScLOUmk5F7WTBN7nX5CGkd',
        onChoose: function(point) {
          onPointSelected(point);
          closeCdekModal();
        }
      });

      mapContainer.innerHTML = '';
      mapContainer.appendChild(cdekWidget.getContainer());
    } else {
      console.error('CDEK Widget not loaded');
      // Fallback - простая кнопка
      openMapBtn.onclick = function() {
        alert('Виджет СДЭК временно недоступен. Пожалуйста, попробуйте позже.');
      };
    }
  }

  // Обработчик выбора пункта СДЭК
  function onPointSelected(point) {
    console.log('Selected point:', point);
    
    cdekAddressDisplay.textContent = point.name;
    cdekFullAddress.textContent = point.location.address;
    cdekWorkHours.textContent = point.workTime || 'Пн-Пт 9:00-18:00';
    cdekPhone.textContent = point.phones?.[0]?.number || 'не указан';
    
    cdekPointCode.value = point.code;
    cdekAddressInput.value = point.location.address;
    cdekCity.value = point.location.city;
    
    // Добавляем визуальное подтверждение выбора
    cdekWidgetContainer.classList.add('cdek-success');
    
    checkForm();
  }

  // Открытие модального окна СДЭК
  function openCdekModal() {
    cdekModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Инициализируем виджет при первом открытии
    if (!cdekWidget) {
      setTimeout(() => {
        initCdekWidget();
      }, 100);
    }
  }

  // Закрытие модального окна
  function closeCdekModal() {
    cdekModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }

  // Обработчики событий
  deliveryOptions.forEach(opt => opt.addEventListener('change', e => {
    expressAddressContainer.classList.add('hidden');
    cdekWidgetContainer.classList.add('hidden');
    cdekWidgetContainer.classList.remove('cdek-success');
    
    if (deliveryExpressRadio.checked) {
      expressAddressContainer.classList.remove('hidden');
    } else if (deliveryCdekRadio.checked) {
      cdekWidgetContainer.classList.remove('hidden');
    }
    
    checkForm();
  }));

  // Открытие карты СДЭК
  openMapBtn.addEventListener('click', openCdekModal);

  // Закрытие модального окна
  closeModal.addEventListener('click', closeCdekModal);
  cdekModal.addEventListener('click', (e) => {
    if (e.target === cdekModal) {
      closeCdekModal();
    }
  });

  // Закрытие по ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cdekModal.classList.contains('hidden')) {
      closeCdekModal();
    }
  });

  // Слушатели для проверки формы
  paymentOptions.forEach(opt => opt.addEventListener('change', checkForm));
  addressInput.addEventListener('input', checkForm);

  // Инициализация - скрываем все дополнительные блоки
  expressAddressContainer.classList.add('hidden');
  cdekWidgetContainer.classList.add('hidden');
});