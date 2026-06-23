import "./home.css";
import school from "../assets/images/school.png";
import star1 from "../assets/images/star1.png";
import { useSelector, useDispatch } from "react-redux";
import { use } from "react";

const Home = () => {
  const students = useSelector((state) => state.students.students);
  const timetable = [
    {
      day: "Monday",
      periods: ["Maths", "English", "EVS", "PT", "Arabic", "Drawing"],
    },
    {
      day: "Tuesday",
      periods: ["Malayalam", "Science", "IT", "Song", "Maths", "Dance"],
    },
    {
      day: "Wednesday",
      periods: ["English", "Arabic", "Sport Training", "Maths", "EVS", "PT"],
    },
    {
      day: "Thursday",
      periods: ["Science", "Malayalam", "Drawing", "IT", "Dance", "English"],
    },
    {
      day: "Friday",
      periods: ["Maths", "EVS", "Song", "Arabic", "PT", "Sport Training"],
    },
  ];

  return (
    <>
      <div className="container-fluid">
        <div className="school-wrap">
          <img className="img-fluid school-img" src={school} alt="school" />

          <div className="text-on-school">
            <h3 className="head-text">
              A place filled with laughter,
              <br />
              learning, curious minds,
              <br />
              colorful stories, and the joy of
              <br />
              discovering something new every day.
            </h3>
          </div>
        </div>

        <div className="timetable-container">
          
          <h1 className="table-title"> Class Time Table </h1>
          <div className="table-wrapper">
            
            <table>
              
              <thead>
                
                <tr>
                  
                  <th>Day</th> <th>Period 1</th> <th>Period 2</th>
                  <th>Period 3</th> <th>Period 4</th> <th>Period 5</th>
                  <th>Period 6</th>
                </tr>
              </thead>
              <tbody>
                
                {timetable.map((item, index) => (
                  <tr key={index}>
                    
                    <td className="day-name"> {item.day} </td>
                    {item.periods.map((subject, i) => (
                      <td
                        key={i}
                        className={subject.toLowerCase().replace(" ", "")}
                      >
                        
                        {subject}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
