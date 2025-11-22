function HELLOWORLD(){

    let tmoe = Number (document.getElementById("tmoe").value);
    let omoe = Number (document.getElementById("omoe").value);

    let tmou = Number (document.getElementById("tmou").value);
    let omou = Number (document.getElementById("omou").value);

    let tmom = Number (document.getElementById("tmom").value);
    let omom = Number (document.getElementById("omom").value);

    let tmoc = Number (document.getElementById("tmoc").value);
    let omoc = Number (document.getElementById("omoc").value);

    let tmob = Number (document.getElementById("tmob").value);
    let omob = Number (document.getElementById("omob").value);

    let tm = tmoe + tmou + tmom + tmoc + tmob;
    let om = omoe + omou + omom + omoc + omob;
    let percentage = ( om / tm ) * 100;
    let grade = "";
    if(percentage >= 80){
        grade="A+";
    }else if(percentage >= 70){
        grade="A";
    }else if(percentage >= 60){
        grade="B";
    }else if(percentage >= 50){
        grade="C";
    }else if(percentage >= 40){
        grade="D";
    }else if(percentage >= 33){
        grade="E";
    }else{
        grade="F";
    }    

    alert(`Total Marks: ${tm}\n Obtained Marks: ${om}\n Percentage: ${percentage}% \n Grade: ${grade}`);
}