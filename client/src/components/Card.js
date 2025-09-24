import React, { useEffect, useState, useRef } from "react";
import { Api } from "../api/ApiRequest";
import { Modal, Button, Card, Container, Row, Col } from "react-bootstrap";

export default function QuotesReel({ autoplay = true, interval = 9000 }) {
  const [quotes, setQuotes] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ books: "", author: "", text: "" });
  const timerRef = useRef(null);

  const getQuotes = async () => {
    try {
      setLoading(true);
      const data = await Api({ method: "GET", url: "/getData" });
      setQuotes(data?.data || []);
    } catch (err) {
      console.error("Fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const createQuote = async () => {
    if (!formData.books || !formData.author || !formData.text) {
      return alert("Please fill all fields");
    }
    try {
      const res = await Api({
        method: "POST",
        url: "/create-quotes  ",
        data: formData,
      });
      setQuotes((prev) => [...prev, res.data]);
      setIndex(quotes.length);
      setFormData({ books: "", author: "", text: "" });
      setShowForm(false);
      getQuotes();
    } catch (err) {
      console.error("Create error", err);
      alert("Failed to add quote");
    }
  };

  const handleLike = async (id) => {
    try {
      const updated = await Api({ method: "POST", url: `/update-like/${id}` });
      setQuotes((prev) =>
        prev.map((q) => (q._id === updated._id ? updated : q))
      );
      getQuotes();
    } catch (err) {
      console.error("Like error", err);
    }
  };

  const handleShare = (quote) => {
    const text = `“${quote.text}” — ${quote.author} (${quote.books})`;
    if (navigator.share) {
      navigator.share({ title: quote.books, text });
    } else {
      navigator.clipboard?.writeText(text).then(() => {
        alert("Quote copied to clipboard!");
      });
    }
  };

  useEffect(() => {
    getQuotes();
  }, []);

  useEffect(() => {
    if (isPlaying && quotes.length) {
      timerRef.current = setInterval(
        () => setIndex((i) => (i + 1) % quotes.length),
        interval
      );
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, quotes, interval]);

  if (loading) return <p className="text-center mt-5">Loading quotes...</p>;
  if (!quotes.length)
    return <p className="text-center mt-5">No quotes available</p>;

  const goNext = () => setIndex((i) => (i + 1) % quotes.length);
  const goPrev = () => setIndex((i) => (i - 1 + quotes.length) % quotes.length);
  const current = quotes[index];

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <Card
        className="text-center shadow p-4 mb-3"
        style={{ maxWidth: "600px", width: "100%" }}
      >
        <Card.Body>
          <Card.Title>{current.books}</Card.Title>
          <Card.Text className="fst-italic fs-5 mb-3">
            “{current.text}”
          </Card.Text>
          <Card.Subtitle className="mb-3 text-muted">
            — {current.author}
          </Card.Subtitle>
          <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
            <i
              className="bi bi-heart-fill text-danger fs-4"
              style={{ cursor: "pointer" }}
              onClick={() => handleLike(current._id)}
            ></i>
            <span>{current.likes}</span>
            <Button variant="primary" onClick={() => handleShare(current)}>
              Share
            </Button>
          </div>

          <div className="d-flex justify-content-center gap-2">
            <Button variant="secondary" onClick={goPrev}>
              ⟵ Prev
            </Button>
            <Button variant="secondary" onClick={() => setIsPlaying((p) => !p)}>
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button variant="secondary" onClick={goNext}>
              Next ⟶
            </Button>
          </div>
          <div className="mt-2 text-muted">
            {index + 1} / {quotes.length}
          </div>
        </Card.Body>
      </Card>

      <Button variant="success" onClick={() => setShowForm(true)}>
        Add Quote
      </Button>

      <Modal
        show={showForm}
        onHide={() => setShowForm(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add New Quote</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="mb-3">
            <Col>
              <input
                className="form-control"
                type="text"
                placeholder="Book Title"
                value={formData.books}
                onChange={(e) =>
                  setFormData({ ...formData, books: e.target.value })
                }
              />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col>
              <input
                className="form-control"
                type="text"
                placeholder="Author"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
              />
            </Col>
          </Row>
          <Row>
            <Col>
              <textarea
                className="form-control"
                placeholder="Quote text"
                rows="4"
                value={formData.text}
                onChange={(e) =>
                  setFormData({ ...formData, text: e.target.value })
                }
              />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowForm(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={createQuote}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
