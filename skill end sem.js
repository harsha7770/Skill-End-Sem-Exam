import Image from "next/image";

export default function Student() {
  // JSON object
  const student = {
    name: "Rahul Kumar",
    rollno: "22A91A05G3",
    department: "CSE",
    profile: "/profile.jpg"  // Place image inside public/profile.jpg
  };

  return (
    <div style={{
      width: "350px",
      margin: "40px auto",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "10px",
      textAlign: "center",
      fontFamily: "Arial"
    }}>
      
      {/* Profile Image */}
      <Image 
        src={student.profile}
        alt="Profile Photo"
        width={150}
        height={150}
        style={{ borderRadius: "50%" }}
      />

      {/* Student Details */}
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Roll No:</strong> {student.rollno}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
}