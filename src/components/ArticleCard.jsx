import { Card, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function ArticleCard({ article }) {
  const navigate = useNavigate();

  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Badge bg="secondary" className="mb-2">{article.category}</Badge>
        <Card.Title style={{ fontSize: '1rem' }}>{article.title}</Card.Title>
        <Card.Text style={{ fontSize: '0.85rem', color: '#666' }}>
          {article.summary || 'No summary available.'}
        </Card.Text>
        <div style={{ fontSize: '0.8rem', color: '#999' }} className="mb-2">
          By <strong>{article.authorUsername}</strong> · {new Date(article.createdAt).toLocaleDateString()}
        </div>
        <div className="mb-2">
          {article.tags && [...article.tags].map(tag => (
            <Badge key={tag} bg="light" text="dark" className="me-1">{tag}</Badge>
          ))}
        </div>
      </Card.Body>
      <Card.Footer className="bg-white border-0">
        <Button size="sm" variant="outline-primary"
          onClick={() => navigate(`/articles/${article.id}`)}>
          Read More
        </Button>
      </Card.Footer>
    </Card>
  );
}