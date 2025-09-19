import React from "react";
import { Card, Avatar, Tooltip } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  HeartOutlined,
  GlobalOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

const { Meta } = Card;

const UserCard = ({ user, onEdit }) => {
  return (
    <Card
      hoverable
      style={{
        width: "100%",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
      }}
      cover={
        <div style={{ display: "flex", justifyContent: "center", padding: "16px" }}>
          <Avatar
            size={120}
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}&mood=happy`}
            alt={user.name}
          />
        </div>
      }
      actions={[
        <Tooltip title="Like" key="like">
          <HeartOutlined style={{ color: "red" }} />
        </Tooltip>,
        <Tooltip title="Edit" key="edit">
          <EditOutlined onClick={() => onEdit(user)} />
        </Tooltip>,
        <Tooltip title="Delete" key="delete">
          <DeleteOutlined />
        </Tooltip>,
      ]}
    >
      <Meta
        title={user.name}
        description={
          <div>
            <p>
              <MailOutlined style={{ marginRight: 6 }} />
              {user.email}
            </p>
            <p>
              <PhoneOutlined style={{ marginRight: 6 }} />
              {user.phone}
            </p>
            <p>
              <GlobalOutlined style={{ marginRight: 6 }} />
              <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </p>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;
