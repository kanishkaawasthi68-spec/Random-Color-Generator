const containerEl=document.querySelector(".container");
for(let index=0;index<30;index++){
    const boxEl=document.createElement("div");
    boxEl.classList.add("box");
    containerEl.appendChild(boxEl);
}

const colorContainerEls=document.querySelectorAll(".box");

genrateColors()

function genrateColors(){
    colorContainerEls.forEach((colorCointainerEl)=>{
        const newColorCode=randomColor()
        colorCointainerEl.style.backgroundColor="#" + newColorCode;
        colorCointainerEl.innerText="#" + newColorCode


    })

}
function randomColor(){
    const chars="0123456789abcdef"
    const colorCodeLength=6;
    let colorCode=""
    for(let index=0;index<colorCodeLength;index++){
        const randomNum=Math.random()*chars.length;
        colorCode+=chars.substring(randomNum,randomNum+1);
        
    }
    return colorCode;


}