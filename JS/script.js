const empName=document.getElementById("name");
const email=document.getElementById("email");
const role=document.getElementById("role");
const experience=document.getElementById("experience");
const salary=document.getElementById("salary");
const submitBtn=document.getElementById("submit");



const error="border-1 border-red-500 rounded outline-none";
const normal="outline-none border-2 border-green-400 rounded py-1 px-3";







 //empName.addEventListener("input",(event)=>{
  //console.log(event.target.value);
  //const empNameValue=event.target.value;

  //if(empNameValue.length < 3){
    //empName.classList = error;
  //}

  //else{
     // empName.classList=normal;
 // }

//});

const empList = [];
submitBtn.addEventListener("click",(e) => {
   e.preventDefault();
      empList.push({
      name:empName.value,
      email:email.value,
      role: role.value,
      experience: experience.value,
      salary:salary.value,
      });

console.log(empList)
});