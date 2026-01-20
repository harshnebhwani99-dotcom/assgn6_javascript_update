let steps = document.querySelectorAll("#employeeForm .form-step");
let currentStep = 0;


function showLabel(inputId , message){
    let inpu = document.getElementById(inputId);
    
   
    inpu.innerText = message;
    inpu.style.display = "block";
    
}

function showError(inputId , message){
    let input = document.getElementById(inputId);
    let error = input.nextElementSibling;
   
    error.innerText = message;
    error.style.display = "block";
    input.style.border = "2px solid red";
}


function clearError(inputId){
    let input = document.getElementById(inputId);
    let error = input.nextElementSibling;


    error.innerText = "";
    error.style.display = "none";


    input.style.border = "1px solid #ccc";
}
// password strength logic
    let element = document.getElementById("empPassword");
       
        element.addEventListener("input",function(){
            let value = element.value.trim();


            let hasCapital=false;
            let hasNumber=false;
            let hasSpecial=false;


            for(let i=0;i<value.length;i++){
                let ch=value[i];


                if(ch>='A' && ch<='Z'){
                    hasCapital=true;
                }


                else if(ch>='0' && ch<='9'){
                    hasNumber=true;
                }


                else if(!(ch>='a' && ch<='z')){
                    hasSpecial=true;
                }


            }


            if(hasCapital && hasNumber && hasSpecial){
                document.getElementById("empPassword").style.border="4px solid green";
            }
            else{
                document.getElementById("empPassword").style.border="4px solid red";
            }


        })


    let name;
    let fName;
    let vehicleNumber;

function validateCurrentStep(){




    if(currentStep === 0){
        name = document.getElementById("empName").value.trim();


        if(name.length < 2 || !isNaN(name)){
            showError("empName","Name must be at least 2 letter and not a number");
            return false;
        }


        else{
            clearError("empName");
        }

        fName = name.split(" ")[0];
        let message = "May I Know your Gender "+fName;

        showLabel("label-gender",message);
    }


    // gender check
    if(currentStep === 1){
        
       

        let selected = document.querySelector('input[name="gender"]:checked');
        let error = steps[1].querySelector(".error-text");


        if(!selected){
            error.innerText = "Please select gender";
            error.style.display = "block";
            return false;


        }


        else{
            error.innerText = "";
            error.style.display = "none";
        }

        let message = fName+" Enter your email";

        showLabel("label-email",message);
    }


    // email check


    if(currentStep === 2){
        let email = document.getElementById("empEmail").value.trim();


        if(email.includes("@") === false || email.includes(".") ===false){
            showError("empEmail","Enter valid Email");
            return false;
        }
        else{
            clearError("empEmail");
        }

        let message = fName+" Create Password";

        showLabel("label-password",message);
    }


    // password check


    if(currentStep === 3){
        let password = document.getElementById("empPassword").value.trim();
       
        if(password.length < 8 ){
            showError("empPassword","Password must be at least 8 charecters");
            return false;
        }
        else{
            clearError("empPassword");
        }

        let message = fName+" Enter Password Again";

        showLabel("label-confirm-password",message);
    }


    // confirm password check


    if(currentStep === 4){
        let pass = document.getElementById("empPassword").value.trim();
        let confirm = document.getElementById("empConfirm").value.trim();


        if(pass != confirm){
            showError("empConfirm","Passwords do not match");
            return false;
        }
        else{
            clearError("empConfirm");
        }

        let message = fName+" Enter Phone Number";

        showLabel("label-phone",message);
    }


    // Phone check


    if(currentStep === 5){
        let phone = document.getElementById("empPhone").value.trim();


        if(isNaN(phone)){
            showError("empPhone","Enter Numeric value");
            return false;
        }
       
        if(phone.length < 10){
            document.getElementById("error-ph").innerText="Phone Number should have atleast 10 Numbers";
            document.getElementById("error-ph").style.display="block";
            return false;
        }


        else{
            document.getElementById("error-ph").innerText=" ";
            document.getElementById("error-ph").style.display="none";
        }
    }


    return true;


}


function nextStep(){
   
    if(currentStep<steps.length-1){
        steps[currentStep].classList.remove("active");
        currentStep++;
        steps[currentStep].classList.add("active");
    }




    else{
        // display empID


        let empId ="EMP/"+ Math.floor(Math.random() * 100000);


        document.getElementById("empSuccessDiv").style.display="block";
        document.getElementById("employeeForm").style.display = "none"
        document.getElementById("empSuccess").style.display="block";
        document.getElementById("empSuccess").innerText= "Employee Registration Successfully! Your EmpID is: "+empId;
        document.getElementById("empSuccess-2").style.display="block";
        document.getElementById("empSuccess-2").innerHTML="<a href='#vehicleDetails' onClick=\"openSection('vehicle')\">Click Here</a><span> to Add Vehicle</span>";


        // document.getElementById("employeeForm").style.display="none";
        // document.getElementById("empSuccess").style.display="block";
        // document.getElementById("empSuccess").innerText = "Employee Registration Successfully! Your EmpID is: "+empId;
    }
}


document.getElementById("employeeForm").addEventListener("keydown",function(e){
   
   
    if(e.key === "Enter"){
       
        e.preventDefault();
       
        if(validateCurrentStep()){
            nextStep();
        }
    }
});






/*
 --- vehicle section--
*/
let vehicleType;
let stepsVehicle = document.querySelectorAll("#vehicleForm .form-step");


let currentStepVehicle = 0;
stepsVehicle[0].classList.add("active");






    function nextStepVehicle(){
        stepsVehicle[currentStepVehicle].classList.remove("active");
        currentStepVehicle++;
        if(currentStepVehicle < stepsVehicle.length){
           
            stepsVehicle[currentStepVehicle].classList.add("active");
        }
    }


    function validateVehicle(){


    // STEP 0: Vehicle type
    if(currentStepVehicle === 0){
        let vehicleSelect = document.getElementById("vehicleType");
        vehicleType = vehicleSelect.value;


        if(vehicleType === "Select" || vehicleType === ""){
            alert("Please select vehicle type");
            return false;
        }


        return true;
    }


    // STEP 1: Vehicle number (for now always true)
    if(currentStepVehicle === 1){
        vehicleNumber=document.getElementById("vehicle-number").value;
        console.log(vehicleNumber);
        return true;
    }


    // STEP 2: Vehicle identification (last step)
    if(currentStepVehicle === 2){
       
        return false;
    }


    return false;
}


document.getElementById("vehicleForm").addEventListener("keydown",function(e){


   
   
    if(e.key === "Enter"){


        e.preventDefault();
       
        if(validateVehicle()){


            console.log("validateVehicle "+currentStepVehicle);
            nextStepVehicle();
        }


        else{
            document.getElementById("vehicleSuccessDiv").style.display="block";
            document.getElementById("vehicleForm").style.display = "none"
            document.getElementById("empSuccessVehicel").style.display="block";
            document.getElementById("empSuccessVehicel").innerText="Vehicle Registered Successfully";
            document.getElementById("empSuccessVehicel-2").style.display="block";
            document.getElementById("empSuccessVehicel-2").innerHTML="<a href='#pricing-details' onClick=\"openSection('pricing')\">Click Here</a><span> to select Pricing</span>";
        }
       
    }
});


// pricing section
    let currency;
    document.getElementById("currency-dropdown").addEventListener("change",function(){
        let currencyType=document.getElementById("currency-dropdown");
         currency = currencyType.value;
       
        if(currency !== ""){
            document.getElementById("price-cards").style.display="block";
            pricing();
        }
    });


    document.getElementById("buy-daily").addEventListener("click", function(e){
    e.preventDefault();
    showFinalPrice("daily");
});


document.getElementById("buy-monthly").addEventListener("click", function(e){
    e.preventDefault();
    showFinalPrice("monthly");
});


document.getElementById("buy-yearly").addEventListener("click", function(e){
    e.preventDefault();
    showFinalPrice("yearly");
});






function showFinalPrice(plan){


    let finalPrice = 0;


    if(vehicleType === "cycle"){
        if(plan === "daily") finalPrice = 5;
        if(plan === "monthly") finalPrice = 5*30;
        if(plan === "yearly") finalPrice = 5*365;
    }


    if(vehicleType === "two-wheeler"){
        if(plan === "daily") finalPrice = 15;
        if(plan === "monthly") finalPrice = 15*30;
        if(plan === "yearly") finalPrice = 15*365;
    }


    if(vehicleType === "four-wheeler"){
        if(plan === "daily") finalPrice = 50;
        if(plan === "monthly") finalPrice = 50*30;
        if(plan === "yearly") finalPrice = 50*365;
    }


    // Convert currency
    let displayPrice = finalPrice;
    let sign = " Rs";


    if(currency === "usd"){
        displayPrice = (finalPrice / 90).toFixed(2);
        sign = " $";
    }
    else if(currency === "yen"){
        displayPrice = (finalPrice * 1.7).toFixed(2);
        sign = " ¥";
    }


    alert("Final Price: " + displayPrice + sign);
}








    function pricing(){
       
       
        let daily=document.getElementById("daily");
        let monthly=document.getElementById("monthly");
        let yearly=document.getElementById("yearly");


        let multiply;
        let sign;


        if(currency === "inr"){
            multiply=1;
            sign=" Rs"


        }


        if(currency === "yen"){
            multiply=1.7;
            sign=" Yen"
        }


        if(currency === "usd"){
            multiply=90;
            sign=" USD"
        }


        // displaying price;


        if(vehicleType === "cycle"){
           
            let oneDayPrice=5;
           
             


            if(currency === "usd"){
                daily.innerText = ((oneDayPrice*1)/multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPrice*30/multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPrice*365/multiply).toFixed(2)+sign;
            }
            else{
                daily.innerText = (oneDayPrice*1*multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPrice*30*multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPrice*365*multiply).toFixed(2)+sign;
            }
        }


        if(vehicleType === "two-wheeler"){
           
            let oneDayPriceBike=15;


            if(currency === "usd"){
                daily.innerText = ((oneDayPriceBike*1)/multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPriceBike*30/multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPriceBike*365/multiply).toFixed(2)+sign;
            }
            else{
                daily.innerText = (oneDayPriceBike*1*multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPriceBike*30*multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPriceBike*365*multiply).toFixed(2)+sign;
            }


           
        }


        if(vehicleType === "four-wheeler"){
           
            let oneDayPriceCar=50;


             if(currency === "usd"){
                daily.innerText = ((oneDayPriceCar*1)/multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPriceCar*30/multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPriceCar*365/multiply).toFixed(2)+sign;
            }
            else{
                daily.innerText = (oneDayPriceCar*1*multiply).toFixed(2)+sign;
                monthly.innerText= (oneDayPriceCar*30*multiply).toFixed(2)+sign;
                yearly.innerText= (oneDayPriceCar*365*multiply).toFixed(2)+sign;
            }


           
        }






    }




    function openSection(sectionName){


    // Get all details
    let employee = document.getElementById("employeeDetails");
    let vehicle = document.getElementById("vehicleDetails");
    let pricing = document.getElementById("pricingDetails");


   
   




    // Open the required one
    if(sectionName === "employee"){
        employee.setAttribute("open", true);
        document.getElementById("employee").scrollIntoView({behavior: "smooth"});
    }


    if(sectionName === "vehicle"){
        vehicle.setAttribute("open", true);
        document.getElementById("vehicle").scrollIntoView({behavior: "smooth"});
    }


    if(sectionName === "pricing"){
        pricing.setAttribute("open", true);
        document.getElementById("pricing-section").scrollIntoView({behavior: "smooth"});
    }
}




   







