import { useEffect, useState } from "react";
import NotificationCard from "../components/NotificationCard";
import { useNavigate } from "react-router-dom";
import {
  getNotifications,
  markAsRead,
} from "../api/notificationApi";
import { Log } from "../utils/logger";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [limit, setLimit] = useState(10); // ✅ Top N feature
  const navigate = useNavigate();

  useEffect(() => {
     const fetchData = async () => {
    try {
      const res = await getNotifications({
        studentId: 1042,
        page: 1,
        limit: limit,
      });

      setNotifications(res.data.notifications);

      Log("frontend", "info", "domain", "Fetched notifications");
    } catch (err) {
      Log("frontend", "error", "domain", err.message);
    }
  };
    fetchData();
  }, [limit]);
  
  const fetchData = async () => {
    try {
      const res = await getNotifications({
        studentId: 1042,
        page: 1,
        limit: limit,
      });

      setNotifications(res.data.notifications);

      Log("frontend", "info", "domain", "Fetched notifications");
    } catch (err) {
      Log("frontend", "error", "domain", err.message);
    }
  };

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      fetchData();

      Log("frontend", "info", "domain", "Marked as read");
    } catch (err) {
      Log("frontend", "error", "domain", err.message);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h2 style={{ color: "white" }}>Notifications</h2>
      <div style={{ marginBottom: 15 }}>
        <button onClick={() => navigate("/filter/Event")}>Event</button>
        <button onClick={() => navigate("/filter/Result")}>Result</button>
        <button onClick={() => navigate("/filter/Placement")}>
          Placement
        </button>
      </div>
      <div style={{ marginBottom: 15 }}>
        <button onClick={() => setLimit(3)}>Top 3</button>
        <button onClick={() => setLimit(5)}>Top 5</button>
        <button onClick={() => setLimit(10)}>Top 10</button>
      </div>
      {notifications.length === 0 ? (
        <p style={{ color: "white" }}>No notifications</p>
      ) : (
        notifications.map((n) => (
          <NotificationCard
            key={n._id}
            data={n}
            onRead={handleRead}
          />
        ))
      )}
    </div>
  );
};

export default Notifications;