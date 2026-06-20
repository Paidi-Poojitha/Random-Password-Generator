const btn = document.getElementById("btn");
const text = document.getElementById("text");
const cpy = document.getElementById("cpy");
const alertMsg = document.getElementById("alert");

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

btn.addEventListener("click",()=>{

    alertMsg.style.display="none";

    let password="";

    for(let i=0;i<16;i++){

        password += chars[Math.floor(Math.random()*chars.length)];

    }

    text.value=password;

});


cpy.addEventListener("click",()=>{

    if(text.value==="") return;

    navigator.clipboard.writeText(text.value);

    alertMsg.style.display="block";

    setTimeout(()=>{

        alertMsg.style.display="none";

    },2000);

});

