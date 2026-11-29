document.addEventListener("DOMContentLoaded", function(){
    createNavbar();
    createFooter();

    // Load content images when they enter the visible part of the page.
    function loadVisibleImages() {
        const images = document.querySelectorAll("img[data-src]");

        images.forEach(function (image) {
            const imagePosition = image.getBoundingClientRect();

            if (imagePosition.top <= window.innerHeight && imagePosition.bottom >= 0) {
                image.src = image.dataset.src;
                image.removeAttribute("data-src");
            }
        });
    }

    window.addEventListener("scroll", loadVisibleImages);
    window.addEventListener("resize", loadVisibleImages);
    loadVisibleImages();


});






function createNavbar()
{
    const placeholder=document.querySelector("#navbar-container");
    const nav=document.createElement("nav");
    nav.classList.add("global-nav");
    placeholder.appendChild(nav);



    const logo=document.createElement("a")
    logo.classList.add("logo");
    logo.href="index.html";
    nav.appendChild(logo);
    const image=document.createElement("img");
    image.classList.add("logo-img");
    image.src="assets/final-img-logo.png";
    image.alt="logo";
    logo.appendChild(image);




    const navInfo=[
        { name: "Home", url:"index.html"},
        { name: "Assessment", url:"pages/assessment.html"},
        { name: "Roadmap", url:"pages/roadmap.html"},
        { name: "Compare Career", url:"pages/comparecareer.html"},
        { name: "Explore Career", url:"pages/explorecareer.html"}
    ];
      const navLinks=document.createElement("ul");
    navLinks.classList.add("nav-links");
   
const menubtn=document.createElement("button");
menubtn.classList.add("menu-btn");
menubtn.textContent="☰";
nav.appendChild(menubtn);

nav.appendChild(navLinks);




menubtn.addEventListener("click", function()
{
    navLinks.classList.toggle("active");
    const open=navLinks.classList.contains("active");
    menubtn.setAttribute("aria-expanded", open);
})









    navInfo.forEach(function(anchorlink)
    {
  
    const item =document.createElement("li");
    const anchor=document.createElement("a");
    anchor.textContent=anchorlink.name;
    anchor.href=anchorlink.url;
    item.appendChild(anchor);
    navLinks.appendChild(item);

    });



    const profileDiv= document.createElement("div");
    profileDiv.classList.add("profile-icon");
    profileDiv.title="Profile";

  const proImage=document.createElement("img");
  proImage.classList.add("profile");
  proImage.src="assets/profile-icon.jpg.jpeg";
  proImage.alt="profile-icon";
  profileDiv.appendChild(proImage);
  nav.appendChild(profileDiv);


    
}




function createFooter()
{
    const holderPlace= document.querySelector("#footer-container");
    const footer=document.createElement("footer");
    footer.classList.add("foot");
    holderPlace.appendChild(footer);

    const para=document.createElement("p");
    para.classList.add("fheading");
   
    const footImg=document.createElement("img");
    footImg.src="assets/logo.jpeg";
    footImg.alt="CareerCompass logo";
    para.appendChild(footImg);
    const text=document.createTextNode("CareerCompass");
    para.appendChild(text);

    footer.appendChild(para);

    const para2=document.createElement("p");
    para2.textContent="Your Path to the right career.";
    footer.appendChild(para2);


    const divContainer= document.createElement("div");
    divContainer.classList.add("footer-container");
    footer.appendChild(divContainer);
    const footnav=document.createElement("nav")
    divContainer.appendChild(footnav);
    const h4=document.createElement("h4");
    h4.textContent="Quick links";
    footnav.appendChild(h4);
    const ulist=document.createElement("ul");
    footnav.appendChild(ulist);


    const navInfo=[
        { name: "Home", url:"index.html"},
        { name: "Assessment", url:"pages/assessment.html"},
        { name: "Roadmap", url:"pages/roadmap.html"},
        { name: "Compare Career", url:"pages/comparecareer.html"},
        { name: "Explore Career", url:"pages/explorecareer.html"}
    ];

    navInfo.forEach(function(pages)
    {
    const item =document.createElement("li");
    const anchor=document.createElement("a");
    anchor.textContent=pages.name;
    anchor.href=pages.url;
    item.appendChild(anchor);
    ulist.appendChild(item);
    });




    const divAbout=document.createElement("div")
    const divh4=document.createElement("h4");
    divh4.textContent="About Us";
    divAbout.appendChild(divh4);
   
    
    const divPara= document.createElement("p");
    divPara.textContent="Our website help students explore careers, compare careers and discover career roadmaps so that they can make the best decision for their future.";
    divAbout.appendChild(divPara);
    const aim=document.createElement("p");
    aim.textContent="Our aim is to integrate AI as a career advisor that can understand student's interest, skills and preferences based on them it provides personalized career suggestions, and guide them how to achieve it.";
    divAbout.appendChild(aim);
   divContainer.appendChild(divAbout);


    const contactUs=document.createElement("div")
    const contacth4=document.createElement("h4");
    contacth4.textContent="Contact Us";
    contactUs.appendChild(contacth4);

   
   
    const canchor1= document.createElement("a");
    canchor1.href="mailto:careercompass@gmail.com";
    canchor1.textContent="careercompass@gmail.com";
    contactUs.appendChild(canchor1);


    const canchor2= document.createElement("a");
    canchor2.href="tel:+921234567890";
    canchor2.textContent="+92 xxx xxxxxxx";
    contactUs.appendChild(canchor2);

    divContainer.appendChild(contactUs);



      const lastpara=document.createElement("p")
      lastpara.classList.add("copyright");
      const small=document.createElement("small");
      small.textContent="© 2026 CareerCompass";
      lastpara.appendChild(small);
      footer.appendChild(lastpara);







}


