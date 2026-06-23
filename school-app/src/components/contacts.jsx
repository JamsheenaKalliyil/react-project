import "./contacts.css";

const Contacts = () => {
  const principal = {
    name: "Dr. Fathima Rahman",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    qualification: "PhD Education",
    address: "Green Valley Public School, Kochi",
    phone: "+91 9876543210",
  };

  const classTeacher = {
    name: "Ameen Latheef",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    qualification: "MA English, B.Ed",
    address: "Aluva, Kochi",
    phone: "+91 9876543211",
  };

  const office = {
    name: "School Office",
    phone: "+91 9876543000",
  };

  const librarian = {
    name: "Shahana",
    photo: "https://randomuser.me/api/portraits/women/30.jpg",
    qualification: "MLISc",
    phone: "+91 9876543010",
  };

  const teachers = [
    {
      subject: "Malayalam",
      name: "Suhana",
      photo: "https://randomuser.me/api/portraits/women/12.jpg",
      qualification: "MA Malayalam",
      phone: "+91 9876543201",
    },
    {
      subject: "Hindi",
      name: "Rashid",
      photo: "https://randomuser.me/api/portraits/men/13.jpg",
      qualification: "MA Hindi",
      phone: "+91 9876543202",
    },
    {
      subject: "English",
      name: "Nimisha",
      photo: "https://randomuser.me/api/portraits/women/14.jpg",
      qualification: "MA English",
      phone: "+91 9876543203",
    },
    {
      subject: "Arabic",
      name: "Afsal",
      photo: "https://randomuser.me/api/portraits/men/15.jpg",
      qualification: "BA Arabic",
      phone: "+91 9876543205",
    },
    {
      subject: "Maths",
      name: "Shameer Ali",
      photo: "https://randomuser.me/api/portraits/men/19.jpg",
      qualification: "MSc Maths",
      phone: "+91 9876543206",
    },
    {
      subject: "IT",
      name: "Niyas P",
      photo: "https://randomuser.me/api/portraits/men/21.jpg",
      qualification: "MCA",
      phone: "+91 9876543207",
    },
    {
      subject: "EVS",
      name: "Rinsha Basheer",
      photo: "https://randomuser.me/api/portraits/women/22.jpg",
      qualification: "BSc Zoology",
      phone: "+91 9876543208",
    },
  ];

  const buses = [
    {
      busNo: "Bus 1",
      driver: "Ashraf",
      staff: "Sameera",
      phone: "+91 9876543301",
    },
    {
      busNo: "Bus 2",
      driver: "Jabbar",
      staff: "Rafi",
      phone: "+91 9876543302",
    },
    {
      busNo: "Bus 3",
      driver: "Sajid",
      staff: "Nafeesa",
      phone: "+91 9876543303",
    },
    {
      busNo: "Bus 4",
      driver: "Shameer",
      staff: "Rubeena",
      phone: "+91 9876543304",
    },
    {
      busNo: "Bus 5",
      driver: "Basheer",
      staff: "Rashida",
      phone: "+91 9876543305",
    },
    {
      busNo: "Bus 6",
      driver: "Navas",
      staff: "Haseena",
      phone: "+91 9876543306",
    },
    {
      busNo: "Bus 7",
      driver: "Ameen",
      staff: "Shahina",
      phone: "+91 9876543307",
    },
  ];

  return (
    <div className="contact-container">
      <h1 className="main-title">School Contact Directory</h1>

      <div className="office-box">
        <h2>School Office</h2>
        <p>{office.phone}</p>
      </div>

      <div className="top-section">
        <div className="profile-card">
          <img src={principal.photo} alt="" />
          <h2>Principal</h2>
          <h3>{principal.name}</h3>
          <p>{principal.qualification}</p>
          <p>{principal.address}</p>
          <a href={`tel:${principal.phone}`}>{principal.phone}</a>
        </div>

        <div className="profile-card">
          <img src={classTeacher.photo} alt="" />
          <h2>Class Teacher</h2>
          <h3>{classTeacher.name}</h3>
          <p>{classTeacher.qualification}</p>
          <p>{classTeacher.address}</p>
          <a href={`tel:${classTeacher.phone}`}>
            {classTeacher.phone}
          </a>
        </div>

        <div className="profile-card">
          <img src={librarian.photo} alt="" />
          <h2>Librarian</h2>
          <h3>{librarian.name}</h3>
          <p>{librarian.qualification}</p>
          <a href={`tel:${librarian.phone}`}>
            {librarian.phone}
          </a>
        </div>
      </div>

      <h2 className="section-title">Teachers</h2>

      <div className="teacher-grid">
        {teachers.map((teacher, index) => (
          <div className="teacher-card" key={index}>
            <img src={teacher.photo} alt="" />
            <h3>{teacher.subject}</h3>
            <p><strong>{teacher.name}</strong></p>
            <p>{teacher.qualification}</p>
            <a href={`tel:${teacher.phone}`}>
              {teacher.phone}
            </a>
          </div>
        ))}
      </div>

      <h2 className="section-title">Transportation</h2>

      <div className="bus-grid">
        {buses.map((bus, index) => (
          <div className="bus-card" key={index}>
            <h3>{bus.busNo}</h3>
            <p><strong>Driver:</strong> {bus.driver}</p>
            <p><strong>Staff:</strong> {bus.staff}</p>
            <a href={`tel:${bus.phone}`}>
              {bus.phone}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;