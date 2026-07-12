import { useNavigate } from "react-router-dom"
import { useAuth } from "../store/Auth-Provider"
import { useEffect } from "react"


const SuccessLogin = () => {
  const navigate = useNavigate()
  const {storeToken} = useAuth()

  useEffect(() =>{
    const userFetcher =  async () =>{
      const params = new URLSearchParams(window.location.search)
      const token = params.get('access_token')
      if(!token){
        return navigate('/login')
      }
       storeToken(token);
      try {
        const response = await fetch('http://localhost:3000/user', {
          method:'GET',
         headers:{
          Authorization :`Bearer ${token}`
         },
         credentials:'include'
        })
         const data  =await response.json()
         console.log("Data:", data);

         if(response.ok){

          localStorage.setItem("user" , JSON.stringify(data.user))
           navigate("/");

         }
         else{

           navigate ("/login")       
        }
        
      } catch (error) {
        console.log(error);
        navigate("/login");
        
      }
      
    }
    userFetcher()


  } , [navigate , storeToken])
  return (

    <div>
      loading ....
    </div>
  )
}

export default SuccessLogin
