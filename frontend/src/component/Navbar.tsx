import { BsThreeDotsVertical } from "react-icons/bs";
import { SlCalender } from "react-icons/sl";
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
const Navbar = () => {
    return (
        <div className='nav'>
            <style>
                {`
                .nav{
                display:flex;
                justify-content:space-between;
                background:white;
                align-item:center;
                background:#191919;
                color:white;
                padding: 20px 100px;
                display: flex;
                align-items: center;
                height: 2rem;
                position: sticky;
                top: 0;
                z-index: 1;

                }
                .left{
                display:flex;
                gap:2rem;
                align-item:center;
                }
                .btn{
                    border-radius: 5px;
                    box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.2); 
                    cursor: pointer; 
                    transition: all 0.2s ease-in-out;
                    padding:4px;
                    background:#000;
                    display:flex;
                    gap:1px;
                }

                .btn button:hover {
                    background: ##2a2929; 
                    color: white; 
                }
                .btn Button{
                border:none;
                border-radius:4px;
                background: transparent; 
                padding:8px 16px;
                color:white;
                
                }
                .btn button.active {
                    background: #4CAF50;
                    color: white;
                }
                .icon{
                display:flex;
                gap:1rem;
                padding-top:7px;
                justify-content:center;
                text-align:center;
                align-item:center;
                }
                .day{
                margin-top:8px;
                }
            `}
            </style>
            <div className="left">
                <div className="btn">
                    <button className="active">Day</button>
                    <button>Week</button>
                </div>
                <div className="icon">
                    <FaAngleLeft />
                    <SlCalender />
                    <FaAngleRight />

                </div>
                <div className="day">Today</div>

            </div>
           
           
            <div><BsThreeDotsVertical /></div>


        </div>
    )
}

export default Navbar