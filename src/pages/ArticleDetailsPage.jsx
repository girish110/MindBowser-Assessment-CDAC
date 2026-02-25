import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { articleAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    articleAPI.getById(id)
      .then(res => setArticle(res.data))
      .catch(() => setError('Article not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await articleAPI.delete(id);
      navigate('/dashboard');
    } catch (e) {
      setError('Failed to delete article.');
    }
  };

  if (loading) return <Container className="mt-5 text-center"><Spinner animation="border" /></Container>;
  if (error)   return <Container className="mt-4"><Alert variant="danger">{error}</Alert></Container>;
  if (!article) return null;

  const isAuthor = user && user.username === article.authorUsername;

  return (
    <Container className="mt-4" style={{ maxWidth: '800px' }}>
      <Button variant="outline-secondary" size="sm" className="mb-3"
        onClick={() => navigate('/')}>← Back</Button>

      <Badge bg="secondary" className="mb-2">{article.category}</Badge>
      <h2>{article.title}</h2>

      <div className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
        By <strong>{article.authorUsername}</strong> ·{' '}
        {new Date(article.createdAt).toLocaleDateString()} ·{' '}
        Updated: {new Date(article.updatedAt).toLocaleDateString()}
      </div>

      <div className="mb-3">
        {article.tags && [...article.tags].map(tag => (
          <Badge key={tag} bg="light" text="dark" className="me-1">{tag}</Badge>
        ))}
      </div>

      <hr />

      <div dangerouslySetInnerHTML={{ __html: article.content }} />

      {isAuthor && (
        <div className="mt-4 d-flex gap-2">
          <Button variant="warning" onClick={() => navigate(`/articles/${id}/edit`)}>
            Edit
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      )}
    </Container>
  );
}