import React from 'react';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import Container from './components/common/Container';
import Button from './components/common/Button';
import SectionHeading from './components/common/SectionHeading';
import Badge from './components/common/Badge';

function App() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '3rem 0' }}>
      <Container size="md">
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            padding: '2.5rem 2rem',
            boxShadow: 'var(--shadow-sm)',
            textAlign: 'center',
          }}
        >
          {/* Sample Badge */}
          <div style={{ marginBottom: '1.25rem' }}>
            <Badge variant="gold" icon={<Sparkles size={14} />}>
              Design System Preview
            </Badge>
          </div>

          {/* Sample Section Heading */}
          <SectionHeading
            eyebrow="Online Quran Learning"
            heading="Quran Academy Design System"
            description="A calm, elegant, and accessible design system crafted with deep emerald green and refined gold tones."
            align="center"
          />

          {/* Sample Buttons: Primary, Secondary, Outline */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '2rem',
            }}
          >
            <Button variant="primary" icon={<BookOpen size={18} />}>
              Primary Button
            </Button>
            <Button variant="secondary" icon={<ArrowRight size={18} />} iconPosition="right">
              Secondary Button
            </Button>
            <Button variant="outline">
              Outline Button
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}

export default App;