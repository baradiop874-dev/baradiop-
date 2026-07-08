const section= document.querySelectorAll("section");
Function aFFicherSection(){
    const hauteur= window.innerHeight;
    section.forEach(section=>{
        const position=
        section.getBoundingClientRect().top;
        if(position<hauteur-100){
            section.style.opacity="1";
            section.style.transform="translateY(0)";
        }
    });
};
const liens=document.querySelectorAll("nav a");
liens.forEach(lien=>{
    lien.addEventListener("click",()=>{
        if(menu.classList.contains("active")){
            menu.classList.remove("active");
        }
    });
});