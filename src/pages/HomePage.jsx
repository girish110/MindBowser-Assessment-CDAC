import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import { articleAPI } from '../services/api';
import ArticleCard from '../components/ArticleCard';

const CATEGORIES = ['ALL','TECH','AI','BACKEND','FRONTEND','DEVOPS','OTHER'];

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('ALL');
  const [loading, setLoading]   = useState(true);


  const fetchArticles = async () => {
    setLoading(true);
    try {
      const params = category !== 'ALL' ? { category } : {};
      const res = await articleAPI.getAll(params);
      setArticles(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) { fetchArticles(); return; }
    setLoading(true);
    try {
      const res = await articleAPI.getAll({ search });
      setArticles(res.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchArticles(); }, [category]);

  return (
    <Container className='mt-4'>
      <h2>Knowledge Hub</h2>
      <Form onSubmit={handleSearch} className='mb-3'>
        <InputGroup>
          <Form.Control placeholder='Search articles...'
            value={search} onChange={e => setSearch(e.target.value)} />
          <Button type='submit'>Search</Button>
          <Button variant='outline-secondary'
            onClick={() => { setSearch(''); fetchArticles(); }}>Clear</Button>
        </InputGroup>
      </Form>
      <div className='mb-3'>
        {CATEGORIES.map(cat => (
          <Button key={cat} variant={category===cat ? 'primary':'outline-primary'}
            className='me-2 mb-2' onClick={() => setCategory(cat)}>{cat}</Button>
        ))}
      </div>
      {loading ? <p>Loading...</p> : (
        <Row>
          {articles.map(a => (
            <Col md={4} key={a.id} className='mb-4'>
              <ArticleCard article={a} />
            </Col>
          ))}
          {articles.length === 0 && <p>No articles found.</p>}
        </Row>
      )}
    </Container>
  );
}
