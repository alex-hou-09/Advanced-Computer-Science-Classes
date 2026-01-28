const accordionBtns = document.querySelectorAll('.accordion-btn')

accordionBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        this.classList.toggle('active')
        const accordionDescription = this.nextElementSibling
        const plusIcon = this.querySelector('.plus-icon')
        const minusIcon = this.querySelector('.minus-icon')

        if(accordionDescription.style.maxHeight) {
            accordionDescription.style.maxHeight = null
            plusIcon.style.display = 'block'
            minusIcon.style.display = 'none'
        } else {
            accordionDescription.style.maxHeight = accordionDescription.scrollHeight + 'px'
            plusIcon.style.display = 'none'
            minusIcon.style.display = 'block'
        }
    })
})

function check(url) {
  window.open(url);
}

const countSelect = document.getElementById('count');

if (countSelect) {
  countSelect.addEventListener('change', function(event) {
    const selectedValue = event.target.value;
    const contentPanels = document.querySelectorAll('.content-panel');

    contentPanels.forEach(panel => panel.classList.remove('active'));

    if (selectedValue) {
      const selectedPanel = document.querySelector(`.content-panel[data-option="${selectedValue}"]`);
      if (selectedPanel) selectedPanel.classList.add('active');
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {

  const stuff = document.querySelectorAll('.animate-image');
  console.log('Images found:', stuff.length);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      console.log('Observed:', entry.target, 'Intersecting:', entry.isIntersecting);
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.4
  });
  
  const images = document.querySelectorAll('.animate-image');
  images.forEach(img => observer.observe(img));
});

document.addEventListener('DOMContentLoaded', () => {
  const apcsaButton = document.querySelector('.CSA'); 
  if (apcsaButton) {
    apcsaButton.addEventListener('click', () => {
      window.location.href = "apcsa.html";
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const acppButton = document.querySelector('.CPP');
  if (acppButton) {
    acppButton.addEventListener('click', () => {
      window.location.href = "acpp.html";
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const apcspButton = document.querySelector('.CSP');
  if (apcspButton) {
    apcspButton.addEventListener('click', () => {
      window.location.href = "apcsp.html";
    });
  }
});