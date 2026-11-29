

let careers =[
    {
    "name":"AI Engineer",
    "category":"technology",
    "description":"Builds software that learns from data, such as chatbots, recommendation systems and image recognition tools.",
    "image":"assets/AI.jpg",
    "caption":"AI Engineer",
    "skills":["Python", "Machine Learning", "Statistics"],
    "learningPath":"Learn Python and Machine Learning",
    "link":"#AI-Engineer"
    },
 

    {
    "name":"Web Developer",
    "category":"technology",
    "description":"Creates websites and web applications that people use in their browser.",
    "image":"assets/web.jpg",
    "caption":"Web developer at work",
    "skills":["HTML","CSS", "JavaScript", "Responsive Design", "Git Basics"],
    "learningPath":"BSComputer Science or Software Engineering or IT, many also learn through online courses.",
    "link":"#Web-developer"
    },

    {
    "name":"UI/UX Designer",
    "category":"design and creativity",
    "description":"Designs apps and websites so they look good and are easy to use.",
    "image":"assets/IX.jpg",
    "caption":"UI/UX Designer",
    "skills":["User Research", "WireFraming and Prototyping", "Visual Design"],
    "learningPath":"Degrees in design, BSComputer Science or Media Studies;a strong protofolio matters.",
    "link":"#UX/UI-Designer"
    }
];


document.addEventListener("DOMContentLoaded", function(){
   const container=document.querySelector(".card-grid");

 let selectedCategory="all";
 let selectedSort="default";
 function renderCareers(list)
 {
    container.textContent="";

    if(list.length===0)
    {
        const msg=document.createElement("p");
        msg.textContent="No careers in this field yet.";
        container.appendChild(msg);
        return;
    }

    list.forEach(function(career)
   {
       const card=document.createElement("article");
       card.classList.add("career-card");
       container.appendChild(card);
   
       const figure=document.createElement("figure")
       card.appendChild(figure);

       const image=document.createElement("img");
       image.dataset.src=career.image;
       image.alt=career.caption;
       figure.appendChild(image);
       const figcaption = document.createElement("figcaption");
       figcaption.textContent=career.caption;
       figure.appendChild(figcaption);


       const cardBody=document.createElement("div");
       cardBody.classList.add("card-body");
       card.appendChild(cardBody);

       const heading=document.createElement("h3");
       heading.textContent=career.name;
       cardBody.appendChild(heading);

       const paragraph=document.createElement("p");
       paragraph.textContent=career.description;
       cardBody.appendChild(paragraph);

       const heading4=document.createElement("h4")
       heading4.textContent="Key Skills";
       cardBody.appendChild(heading4);
       const skillsList=document.createElement("ul");
       cardBody.appendChild(skillsList);
       career.skills.forEach(function(skill)
       {
          const item=document.createElement("li");
          item.textContent=skill;
          skillsList.appendChild(item);
    
        });

       const learningPath= document.createElement("p");
       learningPath.classList.add("path");
       const strong=document.createElement("strong");
       strong.textContent="Learning Path:";
       learningPath.appendChild(strong);
       const span=document.createElement("span")
       span.textContent=career.learningPath;
       learningPath.appendChild(span);

       cardBody.appendChild(learningPath);

       const foot=document.createElement("footer");
       foot.classList.add("card-footer"); 
       cardBody.appendChild(foot);
      const link=document.createElement("a");
      link.classList.add("btn");
      link.textContent="Learn More";
      link.href=career.link;
      foot.appendChild(link);

    });
    
 }

 function updateDisplay(){
    const list=careers.filter(f=>selectedCategory==="all" || f.category===selectedCategory );
    if(selectedSort==="Ascending"){
        list.sort((a,b)=>a.name.localeCompare(b.name));
    } 
    else if(selectedSort==="Descending")
    {
        list.sort((a,b)=>b.name.localeCompare(a.name));
    }
    renderCareers(list);
 }
  renderCareers(careers);
    const categorylist=document.querySelector(".category-list");

    categorylist.addEventListener("click",function(e){
        if(e.target.nodeName=="BUTTON") {
            selectedCategory=e.target.dataset.category;

            updateDisplay();
        }
    })
    const something=document.querySelector("#sort-select");

    something.addEventListener("change",function(e) {
        selectedSort=e.target.value;
        updateDisplay();
    });
});
