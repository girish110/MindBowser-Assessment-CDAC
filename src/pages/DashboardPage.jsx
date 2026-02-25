import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Table, Badge, Button, Alert, Spinner } from 'react-bootstrap';
import { articleAPI } from '../services/api';

export default function DashboardPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  useEffect(() => { fetchMyArticles(); }, []);

  const fetchMyArticles = async () => {
    setLoading(true);
    try {
      const res = await articleAPI.getMy();
      setArticles(res.data);
    } catch (e) {
      setError('Failed to load your articles.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await articleAPI.delete(id);
      setArticles(prev => prev.filter(a => a.id !== id));
    } catch (e) {
      setError('Failed to delete article.');
    }
  };

  if (loading) return <Container className="mt-5 text-center"><Spinner animation="border" /></Container>;

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>My Articles</h3>
        <Button onClick={() => navigate('/articles/new')}>+ New Article</Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {articles.length === 0 ? (
        <Alert variant="info">You have not written any articles yet.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Category</th>
              <th>Tags</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article, index) => (
              <tr key={article.id}>
                <td>{index + 1}</td>
                <td>
                  <span style={{ cursor: 'pointer', color: '#0d6efd' }}
                    onClick={() => navigate(`/articles/${article.id}`)}>
                    {article.title}
                  </span>
                </td>
                <td><Badge bg="secondary">{article.category}</Badge></td>
                <td>
                  {article.tags && [...article.tags].map(tag => (
                    <Badge key={tag} bg="light" text="dark" className="me-1">{tag}</Badge>
                  ))}
                </td>
                <td>{new Date(article.createdAt).toLocaleDateString()}</td>
                <td>
                  <Button size="sm" variant="warning" className="me-2"
                    onClick={() => navigate(`/articles/${article.id}/edit`)}>
                    Edit
                  </Button>
                  <Button size="sm" variant="danger"
                    onClick={() => handleDelete(article.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}