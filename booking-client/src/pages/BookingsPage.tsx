import React, { useState } from "react";
import { Container, ListGroup, Badge, Button } from "react-bootstrap";
import SearchBar from "../components/SearchBar";

const initialBookings = [
  {
    id: 101,
    service: "رحلة بحرية خاصة",
    status: "confirmed",
    date: "2025-08-22",
  },
  {
    id: 102,
    service: "تأجير يخت ليوم كامل",
    status: "pending",
    date: "2025-08-25",
  },
  {
    id: 103,
    service: "جولة غروب الشمس",
    status: "cancelled",
    date: "2025-08-18",
  },
];

const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState(initialBookings);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const cancelBooking = (id: number) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: "cancelled" } : b
    );
    setBookings(updated);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = b.service
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">📅 حجوزاتي</h3>

        {/* مربع البحث */}
        <SearchBar onSearch={setSearchQuery} />

        {/* فلترة حسب الحالة */}
        <div className="mb-3 d-flex gap-2">
          <Button
            variant={statusFilter === "all" ? "primary" : "outline-primary"}
            onClick={() => setStatusFilter("all")}
          >
            الكل
          </Button>
          <Button
            variant={
              statusFilter === "confirmed" ? "success" : "outline-success"
            }
            onClick={() => setStatusFilter("confirmed")}
          >
            مؤكد
          </Button>
          <Button
            variant={statusFilter === "pending" ? "warning" : "outline-warning"}
            onClick={() => setStatusFilter("pending")}
          >
            قيد الانتظار
          </Button>
          <Button
            variant={statusFilter === "cancelled" ? "danger" : "outline-danger"}
            onClick={() => setStatusFilter("cancelled")}
          >
            ملغي
          </Button>
        </div>

        {/* عرض الحجوزات */}
        {filteredBookings.length === 0 ? (
          <div className="text-center text-muted">لا توجد حجوزات حالياً</div>
        ) : (
          <ListGroup>
            {filteredBookings.map((booking) => (
              <ListGroup.Item
                key={booking.id}
                className="d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{booking.service}</strong>
                  <div className="text-muted" style={{ fontSize: "0.85rem" }}>
                    التاريخ: {booking.date}
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Badge
                    bg={
                      booking.status === "confirmed"
                        ? "success"
                        : booking.status === "pending"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {booking.status === "confirmed"
                      ? "مؤكد"
                      : booking.status === "pending"
                      ? "قيد الانتظار"
                      : "ملغي"}
                  </Badge>

                  {booking.status !== "cancelled" && (
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      إلغاء
                    </Button>
                  )}
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </div>
    </Container>
  );
};

export default BookingsPage;
