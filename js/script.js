
    let element = document.getElementsByClassName('element');

    for (let i = 0; i < element.length; i++) {
        element[i].onmouseover=()=>{
            element[i].style.fontSize="17px";
            element[i].style.textDecoration= 'underline';
        }
        element[i].onmouseout=()=>{
            element[i].style.fontSize="16px";
            element[i].style.textDecoration= 'none';

        }
      }




let up = document.getElementById('up');
    onscroll=function(){
      if(scrollY>400){
        up.style.display='block';
      }
      else{
        up.style.display='none';
      }
    }
    up.onclick=()=>{
      window.scroll({
        top:0,
        left:0,
        behavior:'smooth'
      })


    }


let sec2 =document.getElementById('sec2');
let sec3 =document.getElementById('sec3');
let sec4 =document.getElementById('sec4');




let project =document.getElementsByClassName('project');
for (let i = 0; i < project.length; i++) {
    project[i].onmouseover=()=>{ 
        project[i].style.color='#CC2929';


    }
    project[i].onmouseout=()=>{ 
        project[i].style.color='black';
    }
  }




let navbar = document.getElementById('navbar');
window.addEventListener("scroll",()=>{
  if(this.scrollY>450){
    navbar.style.backgroundColor='black';
    navbar.style.padding='0';
  }
  else{
    navbar.style.backgroundColor='transparent';
    navbar.style.padding='8px';
  }
})


const sr = ScrollReveal({
  distance:'60px',
  duration:2500,
  delay:400,
  reset:true
})

sr.reveal('.text',{delay:50,origin:'top'})
sr.reveal('.sec2-img',{delay:300,origin:'left'})
sr.reveal('.sec2-text',{delay:300,origin:'top'})
sr.reveal('.sec-text',{delay:200,origin:'top'})
sr.reveal('.skillelement',{delay:200,origin:'left'})
sr.reveal('.project1',{delay:50,origin:'top'})
sr.reveal('.project2',{delay:100,origin:'top'})
sr.reveal('.project3',{delay:150,origin:'top'})
sr.reveal('.concat-text',{delay:200,origin:'top'})
sr.reveal('.concat-form',{delay:300,origin:'right'})