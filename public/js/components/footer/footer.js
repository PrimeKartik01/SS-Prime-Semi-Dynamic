export function initFooter(containerId = "footer") {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = `

<footer class="bg-slate-950 text-slate-300 ">

    <div class="mx-auto  py-16 w-8/9">

        <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

            <div class=" xl:border-r-[0.5px] border-slate-700 pr-1 text-sm">

                <a href="index.html" class="flex justify-center md:justify-start items-center">
                    <img src="img/logo.webp" alt="SS Prime Infra Logo" class="h-25 object-cover drop-shadow-lg">
                </a>

                <p class=" mt-6">Pune RERA: A52100044653</p>
                <p class=" mt-1 break-words">
                    Gurgaon RERA: RC/HARERA/GGM/3022/2617/2024/735
                </p>

                <p class="mt-3  leading-7">
                    Helping you find premium residential properties across Pune & Gurgaon. Discover luxury apartments, investment opportunities and dream homes from India's leading developers.
                </p>
                
                <div class="flex gap-4 mt-8">

                    <a href="#" class="w-11 h-11 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition">
                        <i class="fa-brands fa-facebook-f"></i>
                    </a>

                    <a href="#" class="w-11 h-11 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition">
                        <i class="fa-brands fa-instagram"></i>
                    </a>

                    <a href="#" class="w-11 h-11 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition">
                        <i class="fa-brands fa-linkedin-in"></i>
                    </a>

                    <a href="#" class="w-11 h-11 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition">
                        <i class="fa-brands fa-youtube"></i>
                    </a>

                </div>

            </div>

            <div class="lg:col-span-2 grid grid-cols-2 gap-2 md:gap-12">
                <div class="xl:border-r-[0.5px] border-slate-700">

                    <h3 class="text-lg font-medium
                     text-white mb-2">
                        Quick Links
                    </h3>

                    <div class="w-14 h-0.5 bg-[#B68D37] mb-6 rounded-lg"></div>

                    <ul class="space-y-3 md:text-light md:text-left text-sm">

                        <li><a href="index.html" class="hover:text-amber-500 transition">Home</a></li>

                        <li><a href="projects.html" class="hover:text-amber-500 transition">Projects</a></li>

                        <li><a href="about.html" class="hover:text-amber-500 transition">About Us</a></li>

                        <li><a href="calculator.html" class="hover:text-amber-500 transition">EMI Calculator</a></li>

                        <li><a href="careers.html" class="hover:text-amber-500 transition">Careers</a></li>

                        <li><a href="contact.html" class="hover:text-amber-500 transition">Contact</a></li>

                    </ul>

                </div>

                <div class="xl:border-r-[0.5px] border-slate-700">

                    <h3 class="text-lg font-medium
                     text-white mb-2">
                        Featured Projects
                    </h3>

                    <div class="w-14 h-0.5 bg-[#B68D37] mb-6 rounded-lg"></div>

                    <ul class="space-y-3  md:text-light md:text-left text-sm">

                        <li><a href="#" class="hover:text-yellow-500 transition">SPJ</a></li>

                        <li><a href="#" class="hover:text-yellow-500 transition">Hero Homes</a></li>

                        <li><a href="#" class="hover:text-yellow-500 transition">AIPL</a></li>

                        <li><a href="#" class="hover:text-yellow-500 transition">Smart World</a></li>

                        <li><a href="#" class="hover:text-yellow-500 transition">Pride World City</a></li>

                    </ul>

                </div>

            </div>

            <div>

                <h3 class="text-lg font-medium
                 text-white mb-2">
                    Contact
                </h3>
                <div class="w-14 h-0.5 bg-[#B68D37] mb-6 rounded-lg"></div>
                

                <div class="space-y-5 text-sm"> 

                    <div class="flex gap-3">
                        <i class="fa-solid fa-location-dot text-[#B68D37] mt-1 shrink-0"></i>
                        <div>
                            <span class="block text-[#B68D37] uppercase tracking-widest font-semibold mb-0.5">GURUGRAM  Office</span>
                            <a href="https://www.google.com/maps/dir//SS+Prime+Infra+Pvt+Ltd,+Ground+floor,+Block-D,+Pioneer+Urban+Square,+Office+no+:-006,+Sector+62,+Gurugram,+Ghata,+Haryana+122098/@28.4199057,77.0931277,14z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x390d23b6f6e61b6f:0x4fc30b68f5127c0!2m2!1d77.0896093!2d28.4150296?entry=ttu&g_ep=EgoyMDI2MDgxNy4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" class="hover:text-yellow-500 transition text-wrap ">
                                Building No./Flat No.: D-G-06, Name Of Premises/Building: Pioneer Urban Square, Road/Street: Sector 62, Locality/Sub Locality: Sector 62, City/Town/Village: Gurugram, District: Gurugram, State: Haryana, PIN Code: 122001
                            </a>
                        </div>
                    </div>

                    <div class="flex gap-3">
                        <i class="fa-solid fa-location-dot text-[#B68D37] mt-1 shrink-0"></i>
                        <div>
                            <span class="block text-[#B68D37] uppercase tracking-widest font-semibold mb-0.5">Maharashtra Office</span>
                            <a href="https://www.google.com/maps?sca_esv=cf5c3a640caff83a&sxsrf=APpeQnunwSMbo_g7QTwFe_fvSVwdW4LGgQ:1787137880010&uact=5&gs_lp=Egxnd3Mtd2l6LXNlcnAiEXNzcHJpbWVpbmZyYSBwdW5lMgYQABgWGB5I4BNQrwZYixJwAXgAkAEAmAGTAaABrQaqAQMwLja4AQPIAQD4AQGYAgagAtQFwgIHECMYsAMYJ8ICChAAGEcY1gQYsAPCAhcQLhjcBhi4BhjaBhjYAhjIAxiwA9gBAcICBBAjGCfCAgcQABiABBgNwgINEC4YgAQYDRjHARivAcICBhAAGB4YDcICBxAjGLACGCfCAgsQABiABBiKBRiGA5gDAOIDBRIBMSBAiAYBkAYGugYECAEYGZIHAzEuNaAH0iayBwMwLjW4B84FwgcFMS4yLjPIBxKACAE&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KV_Hcn0Xv8I7McnmUa5qS3Np&daddr=Office+No.+410,+ICON+Towers,+Survey+Number+83/1,+near+Kasturi+Chowk,+Wakad,+Maharashtra+411057" target="_blank" rel="noopener noreferrer" class="hover:text-yellow-500 ">
                                410, ICON TOWER BHUMKAR CHOWK, WAKAD Pune, Maharashtra 411057, India
                            </a>

                        </div>
                    </div>

                    <div class="flex gap-3">

                        <i class="fa-solid fa-phone text-[#B68D37] mt-1"></i>

                        <a href="tel:+919958299957" class="hover:text-yellow-500">
                            +91-9958299957
                        </a>

                    </div>

                    <div class="flex gap-3">

                        <i class="fa-solid fa-envelope text-[#B68D37] mt-1"></i>

                        <a href="mailto:info@ssprimeinfra.com" class="hover:text-yellow-500">
                            info@ssprimeinfra.com
                        </a>

                    </div>

                </div>

            </div>

        </div>

    </div>

    <div>
    </div>
    <div class="border-t border-slate-800">

        <div class=" w-8/9 mx-auto py-6 flex flex-col md:flex-row justify-between items-center gap-4">

            <div class="text-sm text-slate-500 space-y-1 text-center md:text-left">
                <p>© 2026 SS Prime Infra. All Rights Reserved.</p>
            </div>

            <div class="flex gap-1 text-sm">

                <a href="privacy-policy.html" class="hover:text-amber-500 transition">
                    Privacy Policy
                </a>
            </div>

        </div>

    </div>

</footer>

`;

}