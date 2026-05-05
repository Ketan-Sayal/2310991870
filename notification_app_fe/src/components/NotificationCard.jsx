import { Button } from "@mui/material";

const NotificationCard = ({ data, onRead }) => {
  return (
    <div
      style={{
        border: "1px solid #444",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
        background: data.isRead ? "#2a2a2a" : "#1a1a1a",
        color: "white",
      }}
    >
      <h3>{data.type}</h3>
      <p>{data.message}</p>

      {!data.isRead && (
        <Button
          variant="contained"
          onClick={() => onRead(data._id)}
        >
          Mark as Read
        </Button>
      )}
    </div>
  );
};

export default NotificationCard;