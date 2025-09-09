function beforesubmit(){
    let outputdate= document.querySelector(".outputdate");
    let inputdate= document.querySelector(".inputdate");
    console.log("inputvalu",inputdate.value );
    let formatteddate = new Date(inputdate.value).toLocaleDateString("en-IN");
    outputdate.value= formatteddate;


} 
