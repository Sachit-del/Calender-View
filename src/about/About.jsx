import { Link } from "react-router-dom"
import { SlArrowLeft } from "react-icons/sl";
function About(){

return(

<div  className='pageContainer'>
   <section className="about">
       <div><nav className=' navbar parentContainer'>
                <Link className='text-black hover' to= "/" ><SlArrowLeft /></Link>  
              </nav>
              </div>
      <h2>About Me</h2>
      <p>
        I'm a developer who loves building clean, functional, and modern digital<br/>
        experiences. I focus on simplicity, performance, and good user experience.
     
      </p>
        <p className=" hover">
      -Sachit Mohite
      </p>
      <p>
       
      </p>
    </section>


</div>

)


}
export default About