
var links = document.querySelectorAll('.anchor-lg-screen, .anchor-link');

var sections = [];
for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href');
    if (href && href.startsWith('#')) {
        var section = document.querySelector(href);
        if (section) {
            sections.push(section);
        }
    }
}

function removeActive() {
    for (var i = 0; i < links.length; i++) {
        links[i].classList.remove('active');
    }
}

function scrollSpy() {
    var scrollPos = window.scrollY || window.pageYOffset;
    var offset = 100; 

    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var top = section.offsetTop - offset;
        var bottom = top + section.offsetHeight;

        if (scrollPos >= top && scrollPos < bottom) {
            var id = section.id;
            removeActive();

            for (var j = 0; j < links.length; j++) {
                if (links[j].getAttribute('href') === '#' + id) {
                    links[j].classList.add('active');
                }
            }
        }
    }
}


window.addEventListener('scroll', scrollSpy);









var buttons = document.querySelectorAll('.button-font');
var root = document.documentElement;

var fonts = [
  "var(--font2)",
  "var(--font1)",
  "var(--font3)"
];


var savedIndex = localStorage.getItem('fontIndex');
if (savedIndex !== null) {
  applyFont(savedIndex);
}


for (var i = 0; i < buttons.length; i++) {
  (function(index){
    buttons[index].onclick = function () {
      applyFont(index);
      localStorage.setItem('fontIndex', index);
    };
  })(i);
}

function applyFont(index) {
  root.style.setProperty('--font-body', fonts[index]);

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('active');
  }
  buttons[index].classList.add('active');
}




const body = document.body;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.className = savedTheme;
}


document.querySelector('.background-color1').onclick = function() {
  body.className = 'theme-default';
  localStorage.setItem('theme', 'theme-default'); // حفظ الثيم
};

document.querySelector('.background-color2').onclick = function() {
  body.className = 'theme-pink';
  localStorage.setItem('theme', 'theme-pink');
};

document.querySelector('.background-color3').onclick = function() {
  body.className = 'theme-green';
  localStorage.setItem('theme', 'theme-green');
};

document.querySelector('.background-color4').onclick = function() {
  body.className = 'theme-blue';
  localStorage.setItem('theme', 'theme-blue');
};

document.querySelector('.background-color5').onclick = function() {
  body.className = 'theme-red';
  localStorage.setItem('theme', 'theme-red');
};

document.querySelector('.background-color6').onclick = function() {
  body.className = 'theme-orange';
  localStorage.setItem('theme', 'theme-orange');
};





var toggleBtn = document.querySelector('.btn-togle');
var navLinks = document.querySelector('.nav-links');

toggleBtn.onclick = function () {
  navLinks.classList.toggle('active');
};

var modeBtn = document.querySelectorAll('.btn-mode');

modeBtn.forEach(function (btn) {
  btn.onclick = function () {
    document.body.classList.toggle('light-mode');
  };
});




var scrollBtn = document.getElementById('scroll-to-top');
var header = document.querySelector('.header');
var headerHeight = header.offsetHeight; 

// عند تمرير الصفحة
window.addEventListener('scroll', function() {
    if (window.scrollY > headerHeight) {    
        scrollBtn.classList.remove('d-none');
        scrollBtn.classList.add('d-flex', 'show');
    } else {
        scrollBtn.classList.add('d-none');
        scrollBtn.classList.remove('d-flex', 'show');
    }
});


scrollBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});








const settingBtn = document.getElementById("btn-setting");
const sidebar = document.getElementById("settings-sidebar");
const closeBtn = document.querySelector(".button-close");
const resetBtn = document.querySelector(".btn-footer"); 

settingBtn.addEventListener("click", function () {
    sidebar.classList.toggle("active");
    settingBtn.classList.toggle("active");
});

closeBtn.addEventListener("click", function () {
    closeSlider();
});

resetBtn.addEventListener("click", function () {
    closeSlider();
});

function closeSlider() {
    sidebar.classList.remove("active");
    settingBtn.classList.remove("active");
}









  function filterCards(word, btn) {

  const cards = document.querySelectorAll('.card-item');

  cards.forEach(card => {

    const spanText = card.querySelector('.text-work1 span').innerText.trim();

    if (word === 'الكل' || spanText.includes(word)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }

  });

const buttons = document.querySelectorAll('.style-btn');

  buttons.forEach(button => {
    button.classList.remove('active');
  });

  btn.classList.add('active');

}


var customInputs = document.querySelectorAll(".custom-input");

for (var i = 0; i < customInputs.length; i++) {
  customInputs[i].addEventListener("click", function (e) {
    e.stopPropagation();

    var parent = this.parentElement;
    var optionsBox = parent.querySelector(".options-input");
    var selectedText = this.querySelector("span");
    var arrow = this.querySelector(".arrow-input svg");

  
    var allOptions = document.querySelectorAll(".options-input");
    var allArrows = document.querySelectorAll(".arrow-input svg");

    for (var j = 0; j < allOptions.length; j++) {
      if (allOptions[j] !== optionsBox) {
        allOptions[j].classList.remove("show");
        allArrows[j].style.transform = "rotate(0deg)";
      }
    }

  
    optionsBox.classList.toggle("show");

    if (optionsBox.classList.contains("show")) {
      arrow.style.transform = "rotate(180deg)";
    } else {
      arrow.style.transform = "rotate(0deg)";
    }
  });
}


var options = document.querySelectorAll(".option-input");

for (var k = 0; k < options.length; k++) {
  options[k].addEventListener("click", function (e) {
    e.stopPropagation();

    var parent = this.closest(".mb-3");
    var customInput = parent.querySelector(".custom-input");
    var selectedText = customInput.querySelector("span");
    var arrow = customInput.querySelector(".arrow-input svg");
    var optionsBox = parent.querySelector(".options-input");

    selectedText.textContent = this.textContent.trim();
    optionsBox.classList.remove("show");
    arrow.style.transform = "rotate(0deg)";
  });
}

document.addEventListener("click", function () {
  var allOptions = document.querySelectorAll(".options-input");
  var allArrows = document.querySelectorAll(".arrow-input svg");

  for (var i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.remove("show");
    allArrows[i].style.transform = "rotate(0deg)";
  }
});








var track = document.querySelector('.slider-track');
var slider = Array.from(document.querySelectorAll('.card'));
var nextBtn = document.querySelector('.btn2-postion');
var prevBtn = document.querySelector('.btn1-postion');
var indicators = Array.from(document.querySelectorAll('.btn-indicators'));
var currentIndex = 0;

function cardsPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

function updateSlider() {
  var cardWidth = slider[0].offsetWidth;
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  
  console.log("index:", currentIndex);
  console.log("card:", slider[currentIndex]);

  updateIndicators(); 
}

function updateIndicators() {
  indicators.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
}

function nextSlide() {
  var maxIndex = slider.length - cardsPerView();;
  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateSlider();
}

function prevSlide() {
  var maxIndex = slider.length - cardsPerView();;
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex;
  }
  updateSlider();
}


indicators.forEach(function(dot, i){
  dot.addEventListener('click', function(){
    currentIndex = i; 
    updateSlider();
  });
});

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

updateSlider();



















document.querySelector(".form").addEventListener("submit", function(e) {
    e.preventDefault();

    var fullName = document.getElementById("fullName");
    var email = document.getElementById("emailAddress");
    var description = document.getElementById("textArea");

    var isValid = true;

    var fullNameRegex = /^[A-Za-z ]{2,50}$/;
    var descriptionRegex = /^[A-Za-z0-9\u0600-\u06FF\s.,-]{1,300}$/; 
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   
    if (fullName.value.trim() === "" || !fullNameRegex.test(fullName.value.trim())) {
        fullName.nextElementSibling.classList.add("d-block");
        fullName.nextElementSibling.classList.remove("d-none");
        isValid = false;
    } else {
        fullName.nextElementSibling.classList.remove("d-block");
        fullName.nextElementSibling.classList.add("d-none");
    }

   
    if (email.value.trim() === "" || !emailRegex.test(email.value.trim())) {
        email.nextElementSibling.classList.add("d-block");
        email.nextElementSibling.classList.remove("d-none");
        isValid = false;
    } else {
        email.nextElementSibling.classList.remove("d-block");
        email.nextElementSibling.classList.add("d-none");
    }

  
    if (description.value.trim() === "" || !descriptionRegex.test(description.value.trim())) {
        description.nextElementSibling.classList.add("d-block");
        description.nextElementSibling.classList.remove("d-none");
        isValid = false;
    } else {
        description.nextElementSibling.classList.remove("d-block");
        description.nextElementSibling.classList.add("d-none");
    }

   
    if (isValid) {
       Swal.fire({
    icon: "success",      
    confirmButtonText: "حسنا",      
    title: "تم إرسال رسالتك بنجاح!",
    text: "شكرا لتواصلك. سارد عليك في اقرب وقت",
    background: "#2c3e50",
    customClass: {
        title: 'swal-title',
        icon: 'my-icon',
        confirmButton: 'my-btn'
    }
});
        this.reset();
    }
});
