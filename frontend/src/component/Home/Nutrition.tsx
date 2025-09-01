import { useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Pie } from 'react-chartjs-2';
Chart.register(...registerables);
import { PiNotePencilLight } from "react-icons/pi";

import { FaCodiepie } from "react-icons/fa";
import { FiPieChart } from "react-icons/fi";
const Nutrition = () => {
/*for piechart*/
  const chartRef = useRef(null);

  
  const data = {
    labels: ['Fat', 'Carbs', 'Protein'],
    datasets: [
      {
        label: 'Nutrition',
        data: [50, 20,30],
        backgroundColor: [
          '#5220b6',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
        ],
        borderColor: [
          '#000',
          '#000',
          '#000',
        ],
        borderWidth: 1.5,
      },
    ],
  };


  /*Details*/
const Details = [
    {
      color: "#aa11dd",
      text: "Fat    ",
      value1:"292.5g",
      value2:"160-465g"
    },
    {
      color: 'rgba(54, 162, 235, 1)',
      text: "Carbs  ",
      value1:"292.2g",
      value2:"160-465g"
    },
    {
      color: "rgba(255, 206, 86, 1)",
      text: "Protein",
      value1:"256.5g",
      value2:"235-465g"
    },
    {
      color: "#aa11dd",
      text: "Fiber   ",
      value1:"39g",
      value2:"25g"
    },
    {
      color: 'rgba(54, 162, 235, 1)',
      text: "Sodium  ",
      value1:"3303mg",
      value2:"_"
    },
    {
      color: "rgba(255, 206, 86, 1)",
      text: "Cholesterol",
      value1:"1463mg",
      value2:"_"
    }
  ];

  return (
    <div className="nutri">
      <style>
        {`
        .nutri{
        height:90vh;
        position: sticky;
        top:4.8rem;
        align-items:center;
        padding:0.5rem 2rem;
        display:flex;
        flex-direction:column;
        }
        .main {
          display: flex;
          width:100%;
          justify-content: space-between;
          align-items: center;
          padding: 0 1rem;
        }

        .btn{
          border-radius: 5px;
          box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.2); 
          cursor: pointer; 
          transition: all 0.2s ease-in-out;
          padding:4px;            
        }

        .btn button:hover {
          background: #222121; 
          color: white; 
        }
        .btn Button{
          border:none;
          background: transparent; 
          padding:8px 16px;
          color:white;      
        }
        .btn button.active {
          background: #4CAF50;
          color: white;
        }
        .left{
          font-size:20px;
        }
        .pie{
          width:200px;
          height:200px;
          flex-direction:column;
        }
        .detail{
          display:flex;
          flex-direction:column;
          width:100%
        }
        .third{
        font-size:15px;
        line-height: 0.5;
        }
        .first{
          display:flex;
        }
        .first, .second{
          font-size:18px;
        }
        .first, .second, .third{
          display:flex;
          justify-content:space-between;
          align-items:center;
          line-height:1px;
        }
        .target{
          display:flex;
          gap:2px;
          align-items:center;
          color:#4CAF50;
        }
        .detail {
          display: flex;
          flex-direction: column;
          width: 100%;
          padding: 1rem;
        }

        .first, .second, .third {
          display: flex;
          justify-content: space-between;
          align-items: center; 
          line-height:0.3px;
        }
        .first p:nth-child(2) {
          width: 110px;
          text-align:right;
        }
        .second p:nth-child(1), .third p:nth-child(1) {
          width: 100px;
        }

        .second p:nth-child(2), .third p:nth-child(2) {
          width: 100px;
          text-align: center;
        }

        .second p:nth-child(3), .third p:nth-child(3) {
          width: 100px;
          text-align: right;
        }
        .target {
          display: flex;
          gap: 2px;
          align-items: center;
          color: #4CAF50;
        }   
        .bttn{
          background: transparent;
          border: 1px solid #454444;
          box-shadow: 0px 0px 2px rgba(255, 255, 255, 0.2);
          padding:0.7rem 5rem;
          border-radius:1rem;
          color:white;
        }            
    `}
      </style>
      <div className="main">
              <div className="left">
                Nutrition
              </div>
              <div className="btn">
                    <button className="active"><FiPieChart /></button>
                    <button><FaCodiepie/></button>
              </div>
      </div>

      <div className='pie'>
      <Pie ref={chartRef} data={data} />
      </div>

      <div className='detail'>
        <div className='first'>
          <div></div>
          <p>Totals</p>
          <p className='target'>Target<PiNotePencilLight /></p>
        </div>
        <div className='second'>
          <p>Calories</p>
          <p>3704</p>
          <p>3716</p>
        </div>
         {Details.map((detail, index) => (
          <div key={index} className='third'>
            <p>{detail.text}</p>
            <p>{detail.value1}</p>
            <p>{detail.value2}</p>
          </div>
        ))}
      </div>

      <button className='bttn'>Detailed Nutrition Information</button>
    </div>
  )
}

export default Nutrition