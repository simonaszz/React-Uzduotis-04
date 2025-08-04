import "./StudentInfo.css";

const StudentInfo = () => {
  const student1 = {
    name: "John",
    age: 21,
    grades: [8, 7, 9, 10, 7],
    city: "Kaunas",
    isStudying: true,
  };

  const student2 = {
    name: "Alice",
    age: 22,
    grades: [6, 6, 7, 9, 9],
    city: "Vilnius",
    isStudying: false,
  };

  const getOlderStudent = () => {
    return student1.age > student2.age ? student1.name : student2.name;
  };

  const getLowerAverageStudent = () => {
    const avg = (grades) => grades.reduce((a, b) => a + b) / grades.length;
    return avg(student1.grades) < avg(student2.grades)
      ? student1.name
      : student2.name;
  };

  return (
    <div className="student-container">
      <h2>Student Information</h2>

      <div className="student-card">
        <h3>{student1.name}</h3>
        <p>Age: {student1.age}</p>
        <p>City: {student1.city}</p>
        <p>Studying: {student1.isStudying ? "Yes" : "No"}</p>
        <p>Grades: {student1.grades.join(", ")}</p>
      </div>

      <div className="student-card">
        <h3>{student2.name}</h3>
        <p>Age: {student2.age}</p>
        <p>City: {student2.city}</p>
        <p>Studying: {student2.isStudying ? "Yes" : "No"}</p>
        <p>Grades: {student2.grades.join(", ")}</p>
      </div>

      <div className="results">
        <p>
          <strong>Older student:</strong> {getOlderStudent()}
        </p>
        <p>
          <strong>Lower average grade:</strong> {getLowerAverageStudent()}
        </p>
      </div>
    </div>
  );
};

export default StudentInfo;
