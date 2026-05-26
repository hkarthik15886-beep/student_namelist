import { Link, useNavigate } from "react-router-dom";

function Home() {
  const students = ["Alexai", "John", "Emma", "Riya"];
  const navigate = useNavigate();
  const goToDefaultStudent = () => {
    navigate("/student/Riya");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student List</h1>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <Link to={`/student/${student}`}>{student}</Link>
          </li>
        ))}
      </ul>

      <button onClick={goToDefaultStudent}>
        Go to Default Student
      </button>
    </div>
  );
}

export default Home;