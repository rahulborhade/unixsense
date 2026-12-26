const products = [
    "Portable Gas Detectors",
    "Fixed Gas Detection Systems",
    "Environmental Monitoring",
    "Industrial Safety Instruments",
    "Gas Detection Systems",
    "Calibration Equipment",
    "Safety Instruements"
];

const services = [
    "Calibration Services",
    "Installation Services",
    "Commissioning",
    "Preventive Maintenance",
    "AMC Services",
    "Technical Support"
];

const category = document.getElementById("category");
const requirement = document.getElementById("requirement");

// Load dropdown options
function loadOptions(list, selected = "") {

    requirement.innerHTML = "";

    list.forEach(item => {

        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        if (item === selected) {
            option.selected = true;
        }

        requirement.appendChild(option);

    });

}

// Default load
loadOptions(products);

// Change category manually
category.addEventListener("change", () => {

    if (category.value === "Products") {

        loadOptions(products);

    } else {

        loadOptions(services);

    }

});

// Open modal with auto-selected requirement
function openQuote(type, selectedItem) {

    document.getElementById("quoteModal").classList.add("active");

    category.value = type;

    if (type === "Products") {

        loadOptions(products, selectedItem);

    } else {

        loadOptions(services, selectedItem);

    }

}

// Close modal
function closeQuote() {

    document.getElementById("quoteModal").classList.remove("active");

}



const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

    menuToggle.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuToggle.classList.remove("active");

    });

});

document.querySelectorAll('.read-more-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();

        const paragraph = this.closest('.read-more-text');
        paragraph.classList.toggle('expanded');

        this.textContent = paragraph.classList.contains('expanded')
            ? ' Read Less'
            : 'Read More';
    });
});