import { useEffect, useState } from "react"
import "./ApiFetch.css"
import axios from 'axios'

function ApiFetch(){


    let [users,setusers] = useState([])

    let [loading,setloading] = useState(true)

    

    let getUsers = async ()=>{

        try
        {
            let myusers = await axios.get("https://api.github.com/users")
            
            // inside myuser data array is there so inside that gitusers will be there...
            setusers(myusers.data)

            setloading(false)
        }

        catch(err){

            console.log(err)
        }
    }

    //  Avoids multiple rendering of the data from the api

    useEffect(()=>{

        // after 3 sec the images will load 
        setTimeout(()=>{

            getUsers()

        },3000)

        
        // console.log("Effect code")

    },[])


    return(

        <div className="images-block">

            {loading && <span class="loader"></span>}

            {users.map((user)=>{

                return(
                    <img key={user.id} src={user.avatar_url} alt="" height={200} width={200} />
                )
            })}

        </div>  
    )

}


export default ApiFetch;