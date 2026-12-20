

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
    const list=[...careers];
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
    const something=document.querySelector("#sort-select");

    something.addEventListener("change",function(e) {
        selectedSort=e.target.value;
        updateDisplay();
    });
});















/*
document.addEventListener("DOMContentLoaded", function()
{
const form=document.querySelector("#ai-adviser-form");
const interestInput=document.querySelector("#career-interests");
form.addEventListener("submit", function(event)
{
    event.preventDefault();

    const interests =interestInput.value.trim();
    console.log(interests)
});
});

*/


document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("#ai-advisor-form");
    const interestsInput = document.querySelector("#career-interests");
    const status = document.querySelector("#advisor-status");
const results = document.querySelector("#advisor-results");
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const interests = interestsInput.value.trim();

        if (!interests) {
            status.textContent = "Please describe your interests.";
            return;
        }

        status.textContent = "Getting career suggestions...";

        try {
            const response = await fetch("/api/explore-advisor", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ interests })
            });

            if (!response.ok) {
                throw new Error("Request failed");
            }

            const data = await response.json();

          renderRecommendations(data.recommendations);
status.textContent = "Suggestions received!";
        } catch (error) {
            status.textContent = "Could not get suggestions. Please try again.";
        }
    });



function renderRecommendations(recommendations) {
    results.textContent = "";

    recommendations.forEach(function (item) {
        const card = document.createElement("article");
        card.classList.add("advisor-card");

        const title = document.createElement("h3");
        title.textContent = item.career;

        const reason = document.createElement("p");
        reason.textContent = item.reason;

        const skillsTitle = document.createElement("h4");
        skillsTitle.textContent = "Key Skills";

        const skillsList = document.createElement("ul");

        item.skills.forEach(function (skill) {
            const li = document.createElement("li");
            li.textContent = skill;
            skillsList.appendChild(li);
        });

        const pathTitle = document.createElement("h4");
        pathTitle.textContent = "Learning Path";

        const pathList = document.createElement("ol");

        item.learningPath.forEach(function (step) {
            const li = document.createElement("li");
            li.textContent = step;
            pathList.appendChild(li);
        });

        card.appendChild(title);
        card.appendChild(reason);
        card.appendChild(skillsTitle);
        card.appendChild(skillsList);
        card.appendChild(pathTitle);
        card.appendChild(pathList);

        results.appendChild(card);
    });
}

});