import { IoSearch } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { RxHamburgerMenu } from "react-icons/rx";
import { PiBowlFoodFill } from "react-icons/pi";
const Sidemenu = () => {
  const navMenu = [
    {
      icon: SlCalender,
      text: "Planner",
      link: "/",
    },
    {
      icon: PiBowlFoodFill,
      text: "Groceries",
      link: "/",
    },
    {
      icon: IoSearch,
      text: "Discover",
      link: "/",
    }
  ];
  return (
    <div className="sidemenu">
      <style>{`
        .sidemenu {
          background: #000000;
          padding: 20px;
          display:flex;
          align-items: center;
          flex-direction:column;
          height:100vh;
          width:4%;
          gap:3rem;
          position: sticky;
            top: 0;
            z-index: 1;

          @media only screen and (max-width: 768px) {
                  .sidemenu {
                    display: none;
                  }             
                }

        }
        .burger{
        margin-top:1rem;
        font-size:1.5rem;
        padding:0.5rem;
        background:#4CAF50;
        border-radius:50%;
        cursor:pointer;
        color:white;
        }

        
        ul{
        display:flex;
        flex-direction:column;
        gap:2rem;
        align-items: center;
        text-align: center;
        justify-content:center;
        :hover{
       color:green;
       cursor:pointer;}
        
        }
        ul li{
        text-decoration:none;
        display:flex;
        flex-direction:column;
        align-items: center;
        text-align: center;
        justify-content:center;
        margin-right:2rem;
       font-size:1rem;
       gap:0.4rem;
       color:#ffffff;
       
       .icon{
       font-size:1.5rem;
       }

       
        
        
      `}</style>
      <RxHamburgerMenu className="burger" />
      <ul>
        {navMenu.map((nav, index) => (
          <li key={index}>
            <nav.icon className="icon" />
            {nav.text}
          </li>
        ))}
      </ul>



    </div>

  );
};


export default Sidemenu