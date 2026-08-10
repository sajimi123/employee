
// register logic
function register() {


const emp= {
    fname:floatingfirstname.value,
    lname:floatinglastname.value,
    email:floatingemail.value,
    phone:floatingphone.value,
    company:floatingcompany.value,
    pswd:floatingpassword.value,
    cpswd:floatingrepeatpassword.value

}
console.log(emp);

if (emp.fname==""||emp.lname==""||emp.company==""||emp.pswd==""||emp.cpswd==""||emp.phone==""||emp.email==""){
    alert("please fill form")}
else{
   // store employee details into localstorage 
localStorage.setItem(emp.email,JSON.stringify(emp))


// store emp nameinto local storage
localStorage.setItem('username',floatingfirstname.value)


alert("register successfull")
window.location.href="login.html"

}
}


function login(){
     const emp={
        email:userEmail.value,
        pswd:userPassword.value
     }
     

 console.log(emp);

if (emp.email==""||emp.password==""){
    alert("please fill the form")
}else{


    let user = JSON.parse(localStorage.getItem(emp.email))
    console.log(user);
    if(user){
        if(user.password==emp.password){
            alert("login success")
            window.location.href="dashboard.html"
        }
        else{
            alert("incorrect password...")
        }
     } else{
            alert("user not found")
        }
    }
}
    


function addEmployee(){
    const emp = {
        id:empid.value,
        name:empname.value,
        address:empaddr.value,
        designation:empdesg.value,
        experience:empexp.value,
        salary:empsal.value
    }
    console.log(emp);
    if (emp.id==""||emp.name==""||emp.address==""||emp.designation==""||emp.experience==""||emp.salary=="") {
        alert("Please fill the form")
    } else {
        if(emp.id in localStorage){
            alert('Employee already existing...')
        }
        else{
 // Store employee details into local storage
    localStorage.setItem(emp.id,JSON.stringify(emp))
    alert("Employee Added Successfull")   
        }
      
    }
}


function searchEmployee() {
    let empId=emp.value
    console.log(empId);
    if(empId in localStorage){
        let emplDetails= JSON.parse(localStorage.getItem(empId))
        console.log(emplDetails);
        result.innerHTML =
        `
        <div class="w-full bg-sky-700 hover:bg-sky-800 text-white px-4 py-2 rounded-lg shadow">
        Name:${emplDetails.name}<br> Address:${emplDetails.address}<br>  Designation:${emplDetails.designation}<br>  Experience:${emplDetails.experience}<br>
        </div>
        ` 
    }
    else{
        alert("Employee is not found")
    }
}

function logout() {
    localStorage.clear()
    window.location.href="index.html"
}

