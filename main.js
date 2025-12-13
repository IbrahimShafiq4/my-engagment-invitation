const resources = {
    en: {
        translation: {
            "engagement_header": "We invite you to attend our engagement party",
            "engagement_subtitle": "A Celebration of Love & Commitment",
            "engagement_paragraph": "Join us as we celebrate our engagement with friends and family. Your presence will make our special day even more memorable.",
            "typing_text": "Save the date: December 19, 2025",
            "countdown_title": "Countdown to Our Special Day",
            "days": "Days",
            "hours": "Hours",
            "minutes": "Minutes",
            "seconds": "Seconds",
            "invitation_details": "Invitation Details",
            "invitation_text": "We are thrilled to invite you to share in the joy of our engagement. This celebration marks the beginning of our journey together, and we would be honored to have you with us.",
            "date_label": "Date:",
            "date_value": "Friday, December 19, 2025",
            "time_label": "Time:",
            "time_value": "7:00 PM onwards",
            "venue_label": "Venue:",
            "venue_value": "Laylat Al-Omr Hall for Parties",
            "dress_code_label": "Dress Code:",
            "dress_code_value": "as you like😂",
            "additional_info": "Kindly RSVP by December 10, 2025 to help us with arrangements.",
            "location_title": "Event Location",
            "footer_text": "With love and gratitude, we look forward to celebrating with you!",
            "contact_info": "if you are lost call here😂: 01128467654"
        }
    },
    ar: {
        translation: {
            "engagement_header": "ندعوكم لحضور حفل خطوبتنا",
            "engagement_subtitle": "احتفال بالحب والالتزام",
            "engagement_paragraph": "انضموا إلينا ونحن نحتفل بخطوبتنا مع الأصدقاء والعائلة. حضوركم سيجعل يومنا الخاص أكثر تميزًا.",
            "typing_text": "احفظوا التاريخ: 19 ديسمبر 2025",
            "countdown_title": "العد التنازلي ليومنا الخاص",
            "days": "أيام",
            "hours": "ساعات",
            "minutes": "دقائق",
            "seconds": "ثواني",
            "invitation_details": "تفاصيل الدعوة",
            "invitation_text": "يسرنا أن ندعوكم للمشاركة في فرح خطوبتنا. هذا الاحتفال يمثل بداية رحلتنا معًا، وسنشرف بوجودكم معنا.",
            "date_label": "التاريخ:",
            "date_value": "الجمعة، 19 ديسمبر 2025",
            "time_label": "الوقت:",
            "time_value": "السابعة مساءً فصاعدًا",
            "venue_label": "المكان:",
            "venue_value": "قاعة ليلة العمر للحفلات",
            "dress_code_label": "الملابس:",
            "dress_code_value": "براحتك😂",
            "additional_info": "يرجى تأكيد الحضور قبل 10 ديسمبر 2025 لمساعدتنا في الترتيبات.",
            "location_title": "المكان",
            "footer_text": "بكل حب وامتنان، مستنينكم اوعو ما تجوش!",
            "contact_info": "لو توهت رن هنا😂: 01128467654"
        }
    }
};

// Initialize i18next
const i18next = {
    language: localStorage.getItem("lang") || "ar",
    t: function (key) {
        const lang = this.language;
        return resources[lang]?.translation[key] || key;
    },
    changeLanguage: function (lang, callback) {
        this.language = lang;
        if (callback) callback();
    }
};

// DOM Elements
const languageSwitcher = document.getElementById("languageSwitcher");
const gearIcon = document.querySelector('.fa-gear');

// Countdown elements
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

// Initialize
document.addEventListener("DOMContentLoaded", function () {
    // Set initial language
    localStorage.clear();
    i18next.language = localStorage.getItem("lang") || "ar";
    languageSwitcher.value = i18next.language;

    // Update content
    updateContent();

    // Start countdown
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Marquee hover effect
    const marqueeContainer = document.querySelector('.marquee-container');
    const scrolling = document.querySelector('.scrolling');

    if (marqueeContainer && scrolling) {
        marqueeContainer.addEventListener('mouseenter', function () {
            scrolling.style.animationPlayState = 'paused';
        });

        marqueeContainer.addEventListener('mouseleave', function () {
            scrolling.style.animationPlayState = 'running';
        });
    }
});

// Language switcher event
languageSwitcher.addEventListener("change", function () {
    const selectedLang = languageSwitcher.value;
    localStorage.setItem("lang", selectedLang);
    i18next.changeLanguage(selectedLang);
    updateContent();
    setupTypingAnimation(); // Reset typing animation with new language
});

// Update content based on language
function updateContent() {
    // Set document direction
    document.documentElement.dir = i18next.language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle('rtl', i18next.language === "ar");

    // Update all translatable elements
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        element.textContent = i18next.t(key);
    });
}

// Countdown timer
function updateCountdown() {
    const targetDate = new Date('December 19, 2025 19:00:00').getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysElement.textContent = days.toString().padStart(2, '0');
    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
    secondsElement.textContent = seconds.toString().padStart(2, '0');
}
