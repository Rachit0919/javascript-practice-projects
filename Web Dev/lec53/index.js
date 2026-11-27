// function changeText(event){
//     console.log(event);
//     let fpara = document.getElementById('fpara');
//     fpara.textContent = "Good Night";
// }

// let fpara = document.getElementById('fpara');
// fpara.addEventListener('click', changeText);


// let anchorElement = document.getElementById('fanchor');

// anchorElement.addEventListener('click', function(event){
//     event.preventDefault();
//     anchorElement.textContent = "Click done bro!!!"
// })

function alertPara(event){
    if(event.target.nodeName === 'SPAN')
    alert("You have Clicked on para: " + event.target.textContent);
}

let paras = document.querySelectorAll('p');

for(let i = 0; i<paras.length; i++){
    let para = paras[i];
    para.addEventListener('click', alertPara );
    
}