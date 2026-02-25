import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Alert, ButtonGroup } from 'react-bootstrap';
import { articleAPI, aiAPI } from '../services/api';

export default function CreateEditArticlePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '', content: '', summary: '', category: 'TECH', tags: ''
  });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');

  useEffect(() => {
    if (isEdit) {
      articleAPI.getById(id).then(res => {
        const a = res.data;
        setForm({
          title: a.title,
          content: a.content,
          summary: a.summary || '',
          category: a.category,
          tags: a.tags ? [...a.tags].join(',') : ''
        });
      });
    }
  }, [id]);

  const handleAI = async (action) => {
    setAiLoading(true); 
    setAiMessage('');
    try {
      const res = await aiAPI.improve(form.content, action);
      if (action === 'title') {
        setForm(prev => ({ ...prev, title: res.data.result }));
        setAiMessage('Title updated by AI!');
      } else {
        setForm(prev => ({ ...prev, content: res.data.result }));
        setAiMessage('Content improved by AI!');
      }
    } catch (e) { 
      setAiMessage('AI failed: ' + e.message); 
    } finally { 
      setAiLoading(false); 
    }
  };

  const handleGenerateSummary = async () => {
    setAiLoading(true);
    try {
      const res = await aiAPI.summary(form.content);
      setForm(prev => ({ ...prev, summary: res.data.summary }));
      setAiMessage('Summary generated!');
    } catch(e) {} 
    finally { 
      setAiLoading(false); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setLoading(true); 
    setError('');
    try {
      if (isEdit) { 
        await articleAPI.update(id, form); 
      }
      else { 
        await articleAPI.create(form); 
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <Container className='mt-4' style={{maxWidth: '800px'}}>
      <h3>{isEdit ? 'Edit Article' : 'Create New Article'}</h3>
      {error && <Alert variant='danger'>{error}</Alert>}
      {aiMessage && <Alert variant='info'>{aiMessage}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className='mb-3'>
          <Form.Label>Title</Form.Label>
          <Form.Control 
            value={form.title}
            onChange={e => setForm({...form, title: e.target.value})}
            required 
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Category</Form.Label>
          <Form.Select 
            value={form.category}
            onChange={e => setForm({...form, category: e.target.value})}
          >
            {['TECH','AI','BACKEND','FRONTEND','DEVOPS','OTHER'].map(c =>
              <option key={c} value={c}>{c}</option>
            )}
          </Form.Select>
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Content</Form.Label>
          <Form.Control 
            as="textarea"
            rows={10}
            value={form.content}
            onChange={e => setForm({...form, content: e.target.value})}
            required
          />
        </Form.Group>

        {/* AI Buttons */}
        <div className='mb-3 p-3 border rounded bg-light'>
          <strong>AI Assist:</strong>
          <ButtonGroup className='ms-2'>
            <Button 
              size='sm' 
              variant='outline-primary'
              onClick={() => handleAI('improve')} 
              disabled={aiLoading}
            >
              Improve
            </Button>

            <Button 
              size='sm' 
              variant='outline-success'
              onClick={() => handleAI('grammar')} 
              disabled={aiLoading}
            >
              Fix Grammar
            </Button>

            <Button 
              size='sm' 
              variant='outline-warning'
              onClick={() => handleAI('concise')} 
              disabled={aiLoading}
            >
              Make Concise
            </Button>

            <Button 
              size='sm' 
              variant='outline-info'
              onClick={() => handleAI('title')} 
              disabled={aiLoading}
            >
              Suggest Title
            </Button>

            <Button 
              size='sm' 
              variant='outline-secondary'
              onClick={handleGenerateSummary} 
              disabled={aiLoading}
            >
              Generate Summary
            </Button>
          </ButtonGroup>
          {aiLoading && <span className='ms-2'>AI working...</span>}
        </div>

        <Form.Group className='mb-3'>
          <Form.Label>Summary (auto or manual)</Form.Label>
          <Form.Control 
            as='textarea' 
            rows={2} 
            value={form.summary}
            onChange={e => setForm({...form, summary: e.target.value})}
          />
        </Form.Group>

        <Form.Group className='mb-3'>
          <Form.Label>Tags (comma-separated)</Form.Label>
          <Form.Control 
            value={form.tags}
            onChange={e => setForm({...form, tags: e.target.value})}
            placeholder='react, java, spring'
          />
        </Form.Group>

        <Button type='submit' disabled={loading}>
          {loading ? 'Saving...' : (isEdit ? 'Update' : 'Publish')}
        </Button>
      </Form>
    </Container>
  );
}