import { properties } from "../../data/properties.js";
import { submitLead } from "../../utils/api.js";

let popup;
let popupContent;

let propertyIdInput;
let propertyPriceInput;

let projectInput;
let cityInput;
let budgetInput;

const ENQUIRY_SUBMITTED_KEY = "ssPrimeEnquirySubmitted";
const ENQUIRY_OPEN_COUNT_KEY = "ssPrimeEnquiryOpenCount";
const MAX_AUTOMATIC_OPENS = 2;
const INITIAL_POPUP_DELAY = 5000;
const REOPEN_POPUP_DELAY = 40000;
let popupTimer;

function populatePopupProjects(selectedCity = "") {
    const projectSelect = document.querySelector("#popupProjectSelect");
    if (!projectSelect) return;

    projectSelect.innerHTML = '<option value="">Select Project</option>';
    const matchingProperties = selectedCity
        ? properties.filter(property => property.city === selectedCity)
        : properties;
    const uniqueProjects = [...new Set(matchingProperties.map(property => property.title).filter(Boolean))].sort();

    uniqueProjects.forEach(project => {
        const option = document.createElement("option");
        option.value = project;
        option.textContent = project;
        projectSelect.appendChild(option);
    });
}

function hasSubmittedEnquiry() {
    return localStorage.getItem(ENQUIRY_SUBMITTED_KEY) === "true";
}

function hasReachedAutomaticOpenLimit() {
    return Number(localStorage.getItem(ENQUIRY_OPEN_COUNT_KEY) || 0) >= MAX_AUTOMATIC_OPENS;
}

function schedulePopup(delay) {
    clearTimeout(popupTimer);

    if (hasSubmittedEnquiry() || hasReachedAutomaticOpenLimit()) return;

    popupTimer = setTimeout(() => {
        if (!popup.classList.contains("flex") && !hasReachedAutomaticOpenLimit()) {
            localStorage.setItem(
                ENQUIRY_OPEN_COUNT_KEY,
                String(Number(localStorage.getItem(ENQUIRY_OPEN_COUNT_KEY) || 0) + 1)
            );
            openEnquiryPopup();
        }
    }, delay);
}

export function initEnquiryPopup() {
    // If popup doesn't exist, inject it dynamically
    if (!document.querySelector("#enquiryPopup")) {
        const popupContainer = document.createElement("div");
        popupContainer.innerHTML = `
            <div id="enquiryPopup" class="fixed inset-0 z-[9999] hidden items-center justify-center p-4">
                <!-- Overlay -->
                <div id="popupOverlay" class="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

                <!-- Modal -->
                <div id="popupContent"
                    class="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl scale-95 opacity-0 transition-all duration-300">

                    <!-- Header -->
                    <div class="relative p-1 bg-[#232936] text-white">
                        <button id="closePopup" class="absolute top-2 right-2 text-3xl leading-none hover:rotate-90 duration-300">
                            &times;
                        </button>
                        <div class="flex items-center">
                            <img
                                src="img/sspi_logo.webp"
                                alt="SS Prime Infra"
                                class="h-20 md:h-25 object-cover drop-shadow-lg"
                            >
                            <p class="md:text-2xl font-medium mt-3 italic ">
                                # Build Trust Yes We Do
                            </p>
                        </div>
                    </div>

                    <!-- Form -->
                    <form id="popupForm" class="p-4 md:p-8 space-y-5">
                        <!-- Hidden -->
                        <input type="hidden" id="propertyId" name="propertyId">
                        <input type="hidden" id="propertyPrice" name="price">

                        <!-- Name -->
                        <div>
                            <label class="font-semibold block mb-2 text-xs md:text-sm">Full Name</label>
                            <input type="text" id="popupName" name="name" placeholder="Enter your name"
                                class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 text-xs md:text-base" required>
                        </div>

                        <!-- Email -->
                        <div>
                            <label class="font-semibold block mb-2 text-xs md:text-sm">Email Address</label>
                            <input type="email" id="popupEmail" name="email" placeholder="Enter your email"
                                class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 text-xs md:text-base" required>
                        </div>

                        <!-- Phone -->
                        <div>
                            <label class="font-semibold block mb-2 text-xs md:text-sm">Mobile Number</label>
                            <input type="tel" id="popupPhone" name="phone" placeholder="Enter your mobile number"
                                class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 text-xs md:text-base" required>
                        </div>

                        <!-- Project -->
                        <div>
                            <label class="font-semibold block mb-2 text-xs md:text-sm">Interested Project</label>
                            <input type="text" id="popupProject" name="project" readonly
                                class="w-full border rounded-xl p-2 md:px-4 hidden text-xs md:text-base">
                            <select id="popupProjectSelect" name="project"
                                class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 bg-white text-xs md:text-base">
                                <option value="">Select Project</option>
                            </select>
                        </div>

                        <!-- City & Budget -->
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="font-semibold block mb-2 text-xs md:text-sm">City</label>
                                <input type="text" id="popupCity" name="city" readonly
                                    class="w-full border rounded-xl p-2 md:px-4 hidden text-xs md:text-base">
                                <select id="popupCitySelect" name="city"
                                    class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 bg-white text-xs md:text-base">
                                    <option value="">Select City</option>
                                </select>
                            </div>
                            <div>
                                <label class="font-semibold block mb-2 text-xs md:text-sm">Budget</label>
                                <input type="text" id="popupBudget" name="budget" readonly
                                    class="w-full border rounded-xl p-2 md:px-4 hidden text-xs md:text-base">
                                <select id="popupBudgetSelect" name="budget"
                                    class="w-full border rounded-xl p-2 md:px-4 outline-none focus:border-yellow-500 bg-white text-xs md:text-base">
                                    <option value="">Select Budget</option>
                                    <option value="Flexible">Flexible</option>
                                    <option value="Under ₹50 Lakhs">Under ₹50 Lakhs</option>
                                    <option value="₹50 Lakhs - ₹1 Crore">₹50 Lakhs - ₹1 Crore</option>
                                    <option value="₹1 Crore - ₹2 Crore">₹1 Crore - ₹2 Crore</option>
                                    <option value="₹2 Crore - ₹3 Crore">₹2 Crore - ₹3 Crore</option>
                                    <option value="₹3 Crore - ₹5 Crore">₹3 Crore - ₹5 Crore</option>
                                    <option value="₹5 Crore+">₹5 Crore+</option>
                                </select>
                            </div>
                        </div>

                        <!-- Submit -->
                        <div class="flex justify-center items-center">
                            <button type="submit"
                                class="water-wave-box relative group overflow-hidden flex items-center justify-center bg-[#232936] px-8 py-3.5 rounded-3xl gap-2 text-white font-semibold cursor-pointer transition-all duration-300 shadow-md hover:shadow-yellow-500/25 w-full">
                                
                                <!-- Button Text (Above Wave) -->
                                <span class="relative z-10 leading-relaxed tracking-wider text-xs md:text-base">
                                    Enquire Now
                                </span>

                                <!-- Button Icon (Above Wave) -->
                                <svg id="aboutReadMoreIcon" xmlns="http://www.w3.org/2000/svg"
                                    class="relative z-10 w-4 h-3 text-white transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        document.body.appendChild(popupContainer.firstElementChild);

        // Inject stylesheet style block if not already present
        if (!document.querySelector('#enquiryPopupStyles')) {
            const style = document.createElement("style");
            style.id = "enquiryPopupStyles";
            style.textContent = `
                #enquiryPopup {
                    transition: opacity .3s ease;
                }

                #popupContent {
                    transition: transform .3s ease, opacity .3s ease;
                    max-height: calc(100vh - 40px);
                    overflow-y: auto;
                }

                #popupContent::-webkit-scrollbar {
                    width: 6px;
                }

                #popupContent::-webkit-scrollbar-track {
                    background: #f3f4f6;
                }

                #popupContent::-webkit-scrollbar-thumb {
                    background: #eab308;
                    border-radius: 100px;
                }

                #popupContent::-webkit-scrollbar-thumb:hover {
                    background: #ca8a04;
                }

                #popupForm input, #popupForm select {
                    transition: all .25s ease;
                }

                #popupForm select,
                #popupForm select option {
                    font-size: 12px !important;
                }

                #popupForm input::placeholder {
                    font-size: 12px !important;
                }

                @media (min-width: 768px) {
                    #popupForm select,
                    #popupForm select option {
                        font-size: 16px !important;
                    }

                    #popupForm input::placeholder {
                        font-size: 14px !important;
                    }
                }

                #popupForm input:focus, #popupForm select:focus {
                    box-shadow: 0 0 0 4px rgba(234, 179, 8, .15);
                }

                /* Single Middle Wave Button Styles */
                .water-wave-box {
                    position: relative;
                    overflow: hidden;
                    isolation: isolate;
                }

                .water-wave-bg {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                    pointer-events: none;
                    overflow: hidden;
                    border-radius: 24px;
                }

                .single-btn-wave-svg {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 200%;
                    height: 75%;
                    pointer-events: none;
                    animation: btnWaveFlow 4s linear infinite;
                    will-change: transform;
                }

                @keyframes btnWaveFlow {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }

                #closePopup {
                    transition: all .3s ease;
                }

                #closePopup:hover {
                    transform: rotate(90deg);
                }

                @media (max-width:640px) {
                    #popupContent {
                        max-width: 100%;
                        border-radius: 24px;
                    }
                    #popupContent h2 {
                        font-size: 1.8rem;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    popup = document.querySelector("#enquiryPopup");
    popupContent = document.querySelector("#popupContent");

    propertyIdInput = document.querySelector("#propertyId");
    propertyPriceInput = document.querySelector("#propertyPrice");

    projectInput = document.querySelector("#popupProject");
    cityInput = document.querySelector("#popupCity");
    budgetInput = document.querySelector("#popupBudget");

    const closeButton = document.querySelector("#closePopup");
    const overlay = document.querySelector("#popupOverlay");

    if (closeButton) {
        closeButton.addEventListener("click", closeEnquiryPopup);
    }

    if (overlay) {
        overlay.addEventListener("click", closeEnquiryPopup);
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeEnquiryPopup();
        }
    });

    // Populate dropdowns with unique options
    const projectSelect = document.querySelector("#popupProjectSelect");
    const citySelect = document.querySelector("#popupCitySelect");

    if (projectSelect) {
        populatePopupProjects();
        if (projectSelect.dataset.citySyncListenerAttached !== "true") {
            projectSelect.addEventListener("change", () => {
                const selectedProject = properties.find(property => property.title === projectSelect.value);
                if (!selectedProject || !citySelect) return;

                citySelect.value = selectedProject.city;
                populatePopupProjects(selectedProject.city);
                projectSelect.value = selectedProject.title;
            });
            projectSelect.dataset.citySyncListenerAttached = "true";
        }
    }

    if (citySelect) {
        // Keep initial select option
        citySelect.innerHTML = '<option value="">Select City</option>';
        const uniqueCities = [...new Set(properties.map(p => p.city).filter(Boolean))].sort();
        uniqueCities.forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
        if (citySelect.dataset.projectFilterListenerAttached !== "true") {
            citySelect.addEventListener("change", () => populatePopupProjects(citySelect.value));
            citySelect.dataset.projectFilterListenerAttached = "true";
        }
    }

    // Wire up custom event listener from navbar enquire CTA
    window.addEventListener("open-lead-modal", () => {
        openEnquiryPopup();
    });

    // Wire up form submission success handler (guarded against duplicate listener attachment)
    const form = document.querySelector("#popupForm");

    if (form) {
        if (form.dataset.listenerAttached === "true") return;
        form.dataset.listenerAttached = "true";

        form.addEventListener("submit", async (e) => {

            e.preventDefault();

            const submitBtn = form.querySelector("button[type='submit']");
            const originalBtnText = submitBtn.textContent;

            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting...";
            submitBtn.classList.add("opacity-50", "cursor-not-allowed");

            const isSpecificProperty = !!propertyIdInput.value;

            // Query selects fresh inside handler (they live in a different scope)
            const _projectSelect = document.querySelector("#popupProjectSelect");
            const _citySelect = document.querySelector("#popupCitySelect");
            const _budgetSelect = document.querySelector("#popupBudgetSelect");

            const chosenProject = isSpecificProperty
                ? projectInput.value
                : (_projectSelect?.value || "General Enquiry");

            const chosenCity = isSpecificProperty
                ? cityInput.value
                : (_citySelect?.value || "All Cities");

            const chosenBudget = isSpecificProperty
                ? budgetInput.value
                : (_budgetSelect?.value || "Flexible");

            const leadData = {

                name: form.querySelector("#popupName").value.trim(),

                email: form.querySelector("#popupEmail").value.trim(),

                phone: form.querySelector("#popupPhone").value.trim(),

                propertyId: propertyIdInput?.value || "",

                price: propertyPriceInput?.value || "",

                project: chosenProject,

                city: chosenCity,

                budget: chosenBudget,

                source: "Popup Form"

            };

            try {

                const result = await submitLead(leadData);

                if (!result.success) {

                    alert(result.message);

                    return;

                }

                localStorage.setItem(ENQUIRY_SUBMITTED_KEY, "true");
                clearTimeout(popupTimer);

                // Remove any previous success containers if present
                popupContent.querySelectorAll(".enquiry-success").forEach(el => el.remove());

                // Hide header and form
                const header = popupContent.querySelector(".relative.bg-yellow-500");

                form.classList.add("hidden");

                if (header) {
                    header.classList.add("hidden");
                }

                const successContainer = document.createElement("div");

                successContainer.className =
                    "enquiry-success p-10 flex flex-col items-center text-center justify-center space-y-6 animate-fade-in";

                successContainer.innerHTML = `

                <div class="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-emerald-500 shadow-lg shadow-emerald-500/20">

                    <svg class="w-10 h-10 text-emerald-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">

                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>

                    </svg>

                </div>

                <h3 class="text-3xl font-bold text-slate-900">

                    Request Submitted!

                </h3>

                <p class="text-slate-600 leading-relaxed max-w-sm">

                    Thank you,

                    <span class="font-semibold text-slate-800">

                        ${leadData.name}

                    </span>.

                    <br><br>

                    Our property experts are reviewing your request for

                    <span class="font-semibold text-slate-800">

                        ${chosenProject}

                    </span>

                    and will contact you shortly on

                    <span class="font-semibold text-slate-800">

                        ${leadData.phone}

                    </span>.

                </p>

                <div class="w-12 h-1 bg-yellow-500 rounded-full"></div>

            `;

                popupContent.appendChild(successContainer);

                setTimeout(() => {

                    closeEnquiryPopup();

                    setTimeout(() => {

                        successContainer.remove();

                        form.reset();

                        form.classList.remove("hidden");

                        if (header) {
                            header.classList.remove("hidden");
                        }

                    }, 400);

                }, 3500);

            }

            catch (error) {

                console.error("Popup Form Error:", error);

                alert("Something went wrong. Please try again.");

            }

            finally {

                submitBtn.disabled = false;

                submitBtn.textContent = originalBtnText;

                submitBtn.classList.remove("opacity-50", "cursor-not-allowed");

            }

        });

    }

    schedulePopup(INITIAL_POPUP_DELAY);
}

export function openEnquiryPopup(property) {
    const projectSelect = document.querySelector("#popupProjectSelect");
    const citySelect = document.querySelector("#popupCitySelect");
    const budgetSelect = document.querySelector("#popupBudgetSelect");

    if (property) {
        propertyIdInput.value = property.id || "";
        propertyPriceInput.value = property.price || "";
        projectInput.value = property.title || "";
        cityInput.value = property.city || "";
        budgetInput.value = property.priceLabel || "";

        // Show read-only inputs, hide selects
        projectInput.classList.remove("hidden");
        if (projectSelect) projectSelect.classList.add("hidden");

        cityInput.classList.remove("hidden");
        if (citySelect) citySelect.classList.add("hidden");

        budgetInput.classList.remove("hidden");
        if (budgetSelect) budgetSelect.classList.add("hidden");
    } else {
        propertyIdInput.value = "";
        propertyPriceInput.value = "";

        // Hide read-only inputs, show selects
        projectInput.classList.add("hidden");
        if (projectSelect) {
            projectSelect.classList.remove("hidden");
            projectSelect.value = "";
        }

        cityInput.classList.add("hidden");
        if (citySelect) {
            citySelect.classList.remove("hidden");
            citySelect.value = "";
        }
        populatePopupProjects();

        budgetInput.classList.add("hidden");
        if (budgetSelect) {
            budgetSelect.classList.remove("hidden");
            budgetSelect.value = "";
        }
    }

    popup.classList.remove("hidden");
    popup.classList.add("flex");

    requestAnimationFrame(() => {
        popupContent.classList.remove("scale-95", "opacity-0");
        popupContent.classList.add("scale-100", "opacity-100");
    });
}

export function closeEnquiryPopup() {
    popupContent.classList.remove("scale-100", "opacity-100");
    popupContent.classList.add("scale-95", "opacity-0");

    setTimeout(() => {
        popup.classList.remove("flex");
        popup.classList.add("hidden");

        schedulePopup(REOPEN_POPUP_DELAY);
    }, 300);
}
