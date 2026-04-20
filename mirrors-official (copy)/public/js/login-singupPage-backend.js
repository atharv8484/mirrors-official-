document.addEventListener("DOMContentLoaded", function () {

    const login_btn = document.getElementById("login-btn")
    const singup_btn = document.getElementById("singup-btn")
    
    
    singup_btn.addEventListener("click" ,  async(e)=>{
        // e.preventDefault()
        const singup_fullname = document.getElementById("name-signup").value
        const singup_email = document.getElementById("email-address-signup").value
        const singup_password = document.getElementById("password-signup").value   
        
       console.log(singup_fullname ,  singup_email ,  singup_password)
        let user = {
            fullname: singup_fullname,  
            email: singup_email,
            password: singup_password
        }

        const response  = await fetch("/auth/singup" , {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        })

        const data = await response.json()
        alert(data.message)

        console.log(user) 
    })

    login_btn.addEventListener("click" ,  async(e)=>{ 
        const login_email = document.getElementById("email-address-login").value
        const login_password = document.getElementById("password-login").value  
        let user = {
            email: login_email,
            password: login_password
        }

        const response  = await fetch("/auth/login" , { 
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        })
        let data = await response.json()
        if(data.success){
            window.location.href = "/"
        }else{
            alert(data.message)
        }
     })
})