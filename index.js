

function saveName(){
    let name=document.getElementById(`nameInput`).value;
    localStorage.setItem(`Name`,name);
    
}

function getName(){
    const saveData=localStorage.getItem(`Name`)
    console.log(saveData)
    const output=document.getElementById("output").textContent=saveData;


}

function clearStorage(){
    localStorage.clear();    
    output=document.getElementById("output").textContent=`All are clear`;
}