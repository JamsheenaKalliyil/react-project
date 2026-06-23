
// AdminHome.jsx

import "./adminHome.css";

const AdminHome = () => {
  const cards = [
    {
      title: "Total Students",
      count: 520,
      icon: "👨‍🎓",
    },
    {
      title: "Teachers",
      count: 42,
      icon: "👩‍🏫",
    },
    {
      title: "Classes",
      count: 18,
      icon: "🏫",
    },
    {
      title: "Attendance",
      count: "92%",
      icon: "📅",
    },
  ];

  const notices = [
    "Annual Day Celebration on June 12",
    "PTA Meeting this Friday",
    "Class Test starts next week",
    "School reopens on Monday",
  ];

  return (
    <div className="admin-home">

      <div className="top-banner">
        <h1>Welcome Admin</h1>
        <p>Edify School Management Dashboard</p>
      </div>

      <div className="card-grid">
        {cards.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <div className="card-icon">{item.icon}</div>

            <div>
              <h2>{item.count}</h2>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-section">

        <div className="notice-box">
          <h2>Latest Notices</h2>

          {notices.map((notice, index) => (
            <div className="notice-item" key={index}>
              {notice}
            </div>
          ))}
        </div>

        <div className="activity-box">
          <h2>Recent Activities</h2>

          <div className="activity-item">
            New student added to Class 8
          </div>

          <div className="activity-item">
            Attendance updated successfully
          </div>

          <div className="activity-item">
            Exam timetable published
          </div>

          <div className="activity-item">
            New teacher account created
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminHome;