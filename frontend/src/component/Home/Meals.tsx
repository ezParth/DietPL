import { BiRefresh } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { TbArrowsCross } from "react-icons/tb";
const Meals = () => {

  const mealType = [
    {
      icon1: TbArrowsCross,
      icon2: BsThreeDotsVertical,
      text: "Breakfast",
      img1: "img1.jpg",
      img2: "img2.jpg",
      food1: "Banana Sake",
      food2: "Cottage Cheese with Respberries",
      value1: 4,
      value2: 1.5,
      btn: "serving",
    },
    {
      icon1: TbArrowsCross,
      icon2: BsThreeDotsVertical,
      text: "Lunch",
      img1: "img1.jpg",
      img2: "img2.jpg",
      food1: "Chocolate Peanut Protein Shake",
      food2: "Simple Gazpacho",
      value1: 2,
      value2: 0.5,
      btn: "serving",
    },
    {
      icon1: TbArrowsCross,
      icon2: BsThreeDotsVertical,
      text: "Dinner",
      img1: "img1.jpg",
      img2: "img2.jpg",
      food1: "Garlic Chicken",
      food2: "Pomegranante salad",
      value1: 1.5,
      value2: 1,
      btn: "serving",
    },
    {
      icon1: TbArrowsCross,
      icon2: BsThreeDotsVertical,
      text: "Snack",
      img1: "img1.jpg",
      img2: "img2.jpg",
      food1: "Vanilla Walnut Blueberry Yogurt",
      food2: "Cottage Cheese with Respberries",
      value1: 1,
      value2: 1.5,
      btn: "serving",
    }
  ]


  return (
    <div className="meal">
      <style>{`
      .meal{
      width:100%;
      padding:0 1.2rem;
      
      }

      .mealtop {
        display: flex; 
        height:4rem;
        align-items: center;
        justify-content: space-between;
        width:90%;
        
       }

      .left{
      display:flex;
      gap:8rem;
      
      }
      .left div{
      font-size:1.5rem;
      }
      a{
      text-decoration:none;
      color:#9c9999;
      font-size:1rem;
      }
      .right{
      display:flex;
      gap:2rem;
      }


      img{
      height:60px;
      width:80px;
      border-radius:5px;
      }
      
      .sec{
      display:flex;
      flex-direction:column;
      gap:1rem;
      }
      .info{
      display:flex;
      flex-direction:column;
      border-radius:0.4rem;
      background:#333333;
      justify-content:space-between;
      
      }
      button{
          background: transparent;
          border: 1px solid #454444;
          box-shadow: 0px 0px 2px rgba(255, 255, 255, 0.2);
          padding:0.3rem 1rem;
          border-radius:0.4rem;
          color:white;
      }

     .info  .top{
      display:flex;
      justify-content:space-between;
      padding:1rem 1rem 0 1rem;
      }
      .food-item{
      display:flex;
      align-items:center;
      gap:1rem;
      width:98%;
      padding: 1rem 0 1rem 1rem ;
      }
      .food-item:hover{
      background:#514f4f;
      }
      .food-item input{
      display:flex;
      justify-content:space-between;
      }
      .food-item input[type="checkbox"] {
        width: 18px;
        height: 18px;
        background: #2a2a2a;
        appearance: none;
        -webkit-appearance: none;
        border-radius:4px;
        border:1px solid #313131;
        color:green;
      }
      .food-name{
      color:#13ad3f;
      font-size:20px;
      display:flex;
      flex-direction:column;
      gap:4px;
      }
      .food-val{
      display:flex;
      gap:5px;
      }
      .text img{
      width:10px;
      height:10px;
      }
      .left img{
      width:10px;
      height:10px;
      }
      .kya{
      width:90%;
      }

      `}</style>
      <div className="mealtop">
        <div className="left">
          <div>Meals</div>
          <a href="/calories"><img src="calorie.png" alt="" /> 2746 Calories</a>
        </div>
        <div className="right">
          <BiRefresh />
          <BsThreeDotsVertical />
        </div>
      </div>

      <div className="kya">
        <div className="sec">
          {mealType.map((food, index) => (
            <div className="info" key={index}>
              <div className="top">
                <div className="text">
                  <div>{food.text}</div>
                  <a href="/calories"><img src="calorie.png" alt="" /> Calories</a>
                </div>
                <div className="icon">
                  <food.icon1 />
                  <food.icon2 />
                </div>
              </div>
              <div className="food-item">
                <input type="checkbox"/>
                <img src={food.img1} alt="" />
                <div className="food-name">
                  {food.food1}
                  <div className="food-val">
                    <button>{food.value1}</button>
                    <button>{food.btn}</button>
                  </div>
                </div>                
              </div>
               <div className="food-item">
                <input
                  type="checkbox"
                />
                <img src={food.img2} alt="" />
                <div className="food-name">
                  {food.food1}
                  <div className="food-val">
                    <button>{food.value2}</button>
                    <button>{food.btn}</button>
                  </div>
                </div>
              </div>



            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Meals