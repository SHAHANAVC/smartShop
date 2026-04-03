// ViewComplaints.js (Improved Design)
import React, { useState, useEffect } from "react";
import { Card, Button, Form, Badge, Spinner, Accordion } from "react-bootstrap";
import ShopSidebar from "./ShopSidebar";
import ShopNav from "./ShopNav";
import api from "../api";

const ViewComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [loading, setLoading] = useState(false);

  const shopId = localStorage.getItem("shopobjId");

  const fetchShopComplaints = async () => {
    try {
      setLoading(true);
      const res = await api.get("/complaint/shop", {
        params: { shopId },
      });
      setComplaints(res.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReplySubmit = async (complaintId) => {
    try {
      await api.post("/complaint/reply", {
        complaintId,
        replyText: replyText[complaintId],
      });

      setComplaints((prev) =>
        prev.map((c) =>
          c._id === complaintId
            ? {
                ...c,
                reply: {
                  text: replyText[complaintId],
                  dateReplied: new Date(),
                },
              }
            : c
        )
      );

      setReplyText((prev) => ({ ...prev, [complaintId]: "" }));
    } catch (error) {
      console.error("Error submitting reply:", error);
    }
  };

  useEffect(() => {
    if (shopId) fetchShopComplaints();
  }, [shopId]);

  return (
    <>
      <ShopNav />
      <ShopSidebar />

      <div style={{ marginLeft: "300px", width:"70%" }} className="container mt-5 pt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>Customer Complaints</h3>
          <Badge bg="secondary">Total: {complaints.length}</Badge>
        </div>

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" />
          </div>
        ) : complaints.length > 0 ? (
          <Accordion alwaysOpen>
            {complaints.map((complaint, index) => (
              <Accordion.Item eventKey={index.toString()} key={complaint._id}>
                <Accordion.Header>
                  <div className="w-100 d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{complaint.userId?.userFullname || "Anonymous"}</strong>
                      <div className="text-muted small">{complaint.userId?.userEmail}</div>
                    </div>
                    {complaint.reply ? (
                      <Badge bg="success">Replied</Badge>
                    ) : (
                      <Badge bg="warning" text="dark">
                        Pending
                      </Badge>
                    )}
                  </div>
                </Accordion.Header>

                <Accordion.Body>
                  <Card className="border-0">
                    <Card.Body className="p-0">
                      <p className="mb-2">{complaint.complaintText}</p>
                      <small className="text-muted">
                        Submitted on {new Date(complaint.dateSubmitted).toLocaleDateString()}
                      </small>

                      {complaint.reply ? (
                        <div className="mt-3 p-3 bg-light rounded">
                          <strong>Shop Reply</strong>
                          <p className="mb-1">{complaint.reply.text}</p>
                          <small className="text-muted">
                            Replied on {new Date(complaint.reply.dateReplied).toLocaleDateString()}
                          </small>
                        </div>
                      ) : (
                        <div className="mt-3">
                          <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="Write a professional reply..."
                            value={replyText[complaint._id] || ""}
                            onChange={(e) =>
                              setReplyText((prev) => ({
                                ...prev,
                                [complaint._id]: e.target.value,
                              }))
                            }
                          />
                          <Button
                            className="mt-2"
                            onClick={() => handleReplySubmit(complaint._id)}
                            disabled={!replyText[complaint._id]}
                          >
                            Send Reply
                          </Button>
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        ) : (
          <p className="text-muted">No complaints found.</p>
        )}
      </div>
    </>
  );
};

export default ViewComplaints;
