  document.getElementById ("btn").addEventListener("click" , function login(e) {
    e.preventDefault()
  

  const correctEmail ="fatiha"
  const correctpassword ="1111"

  let email = document.getElementById("email").value
  console.log(email);

  let password = document.getElementById("password").value
  console.log(password);
  
  let message = document.getElementById("message")


  if (email==correctEmail && password == correctpassword)
  {console.log("trus");
    message.innerHTML= "email et password validé"
    alert ("email et password validé")
  }
  else{ console.log("false");
    message.innerHTML= "email et password novalidé"
    alert ("email et password novalidé") 
  } 
    })