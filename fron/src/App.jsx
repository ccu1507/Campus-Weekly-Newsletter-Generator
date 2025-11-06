import React, { useState } from 'react';

export default function CampusNewsletterGenerator() {
  const [formData, setFormData] = useState({
    schoolName: '',
    events: '',
    announcements: '',
    achievements: '',
    upcomingDates: '',
    tone: 'professional',
    includeEmojis: false
  });
  const [newsletter, setNewsletter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const generateNewsletter = () => {
    if (!formData.schoolName) {
      setError('Please enter your school/campus name');
      return;
    }

    setLoading(true);
    setError('');
    setNewsletter('');

    // Simulate API call with demo newsletter
    setTimeout(() => {
      const demo = `
═══════════════════════════════════════════════
      ${formData.schoolName.toUpperCase()}
           WEEKLY CAMPUS NEWSLETTER
           ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
═══════════════════════════════════════════════

Dear Campus Community,

Welcome to this week's edition of our newsletter! We're excited to share the latest happenings around campus.

${formData.events ? `
📅 RECENT EVENTS
────────────────────────────────────────────────
${formData.events}

These events brought our community together and created lasting memories!
` : ''}

${formData.announcements ? `
📢 IMPORTANT ANNOUNCEMENTS
────────────────────────────────────────────────
${formData.announcements}

Please take note of these important updates!
` : ''}

${formData.achievements ? `
🏆 ACHIEVEMENTS & RECOGNITION
────────────────────────────────────────────────
${formData.achievements}

Congratulations to everyone for their outstanding accomplishments!
` : ''}

${formData.upcomingDates ? `
📆 UPCOMING IMPORTANT DATES
────────────────────────────────────────────────
${formData.upcomingDates}

Mark your calendars and don't miss out!
` : ''}

Thank you for being part of our vibrant campus community. 
Stay engaged, stay connected!

Best regards,
${formData.schoolName} Communications Team

═══════════════════════════════════════════════
      Follow us on social media for daily updates!
═══════════════════════════════════════════════
`;
      setNewsletter(demo.trim());
      setLoading(false);
    }, 2000);
  };

  const downloadNewsletter = () => {
    const element = document.createElement('a');
    const file = new Blob([newsletter], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `newsletter_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(newsletter);
    alert('Newsletter copied to clipboard!');
  };

  const clearNewsletter = () => {
    setNewsletter('');
    setError('');
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>📰 AI Campus Newsletter Generator</h1>
        <p style={styles.headerSubtitle}>Create professional weekly newsletters in seconds</p>
      </div>

      <div style={styles.mainGrid}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>✏️ Newsletter Details</h2>
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <div style={styles.formGroup}>
            <label style={styles.label}>School/Campus Name *</label>
            <input
              type="text"
              name="schoolName"
              value={formData.schoolName}
              onChange={handleInputChange}
              placeholder="e.g., Springfield University"
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Recent Events</label>
            <textarea
              name="events"
              value={formData.events}
              onChange={handleInputChange}
              placeholder="List any events that happened this week"
              style={{...styles.input, ...styles.textarea}}
            />
            <div style={styles.smallText}>Separate multiple events with commas or new lines</div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Important Announcements</label>
            <textarea
              name="announcements"
              value={formData.announcements}
              onChange={handleInputChange}
              placeholder="Any important announcements"
              style={{...styles.input, ...styles.textarea}}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Student/Faculty Achievements</label>
            <textarea
              name="achievements"
              value={formData.achievements}
              onChange={handleInputChange}
              placeholder="Notable achievements"
              style={{...styles.input, ...styles.textarea}}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Upcoming Important Dates</label>
            <textarea
              name="upcomingDates"
              value={formData.upcomingDates}
              onChange={handleInputChange}
              placeholder="Future dates to remember"
              style={{...styles.input, ...styles.textarea}}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Newsletter Tone</label>
            <select
              name="tone"
              value={formData.tone}
              onChange={handleInputChange}
              style={styles.input}
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly & Casual</option>
              <option value="enthusiastic">Enthusiastic & Energetic</option>
              <option value="formal">Formal & Academic</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <div style={styles.checkboxGroup}>
              <input
                type="checkbox"
                name="includeEmojis"
                checked={formData.includeEmojis}
                onChange={handleInputChange}
                style={styles.checkbox}
              />
              <label style={styles.checkboxLabel}>Include emojis for visual appeal</label>
            </div>
          </div>

          <button 
            onClick={generateNewsletter} 
            style={loading ? {...styles.btnPrimary, opacity: 0.6} : styles.btnPrimary}
            disabled={loading}
          >
            ✨ {loading ? 'Generating...' : 'Generate Newsletter'}
          </button>
        </div>

        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>📄 Generated Newsletter</h2>
          </div>

          <div style={styles.newsletterOutput}>
            {loading ? (
              <div style={styles.loading}>
                <div style={styles.spinner}></div>
                <p style={styles.loadingText}>Generating your newsletter...</p>
              </div>
            ) : newsletter ? (
              <pre style={styles.newsletterText}>{newsletter}</pre>
            ) : (
              <div style={styles.emptyState}>
                <svg style={styles.emptyIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                </svg>
                <p>Your newsletter will appear here</p>
                <p style={styles.smallText}>Fill in the details and click generate</p>
              </div>
            )}
          </div>

          {newsletter && (
            <div style={styles.buttonGroup}>
              <button style={styles.btnSecondary} onClick={downloadNewsletter}>
                💾 Download
              </button>
              <button style={styles.btnSecondary} onClick={copyToClipboard}>
                📋 Copy
              </button>
              <button style={styles.btnSecondary} onClick={clearNewsletter}>
                🗑️ Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    textAlign: 'center',
    color: 'white',
    marginBottom: '40px',
  },
  headerTitle: {
    fontSize: '3em',
    margin: '0 0 10px 0',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  headerSubtitle: {
    fontSize: '1.2em',
    opacity: 0.9,
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  card: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '25px',
    paddingBottom: '15px',
    borderBottom: '2px solid #f0f0f0',
  },
  cardTitle: {
    fontSize: '1.8em',
    color: '#333',
    margin: 0,
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    color: '#555',
    fontWeight: 600,
    fontSize: '0.95em',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '1em',
    fontFamily: 'inherit',
    transition: 'all 0.3s',
    boxSizing: 'border-box',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '80px',
  },
  checkboxGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  checkboxLabel: {
    color: '#555',
    fontWeight: 600,
    fontSize: '0.95em',
    cursor: 'pointer',
  },
  btnPrimary: {
    padding: '14px 30px',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.1em',
    fontWeight: 600,
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    width: '100%',
    marginTop: '10px',
    transition: 'transform 0.3s',
  },
  btnSecondary: {
    padding: '10px 20px',
    background: 'white',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '10px',
    fontSize: '0.95em',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  },
  newsletterOutput: {
    background: '#f8f9fa',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    padding: '20px',
    minHeight: '400px',
    maxHeight: '600px',
    overflowY: 'auto',
  },
  newsletterText: {
    whiteSpace: 'pre-wrap',
    fontFamily: 'Georgia, serif',
    lineHeight: '1.8',
    fontSize: '1em',
    color: '#333',
    margin: 0,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '400px',
    color: '#999',
    textAlign: 'center',
  },
  emptyIcon: {
    width: '80px',
    height: '80px',
    marginBottom: '20px',
    opacity: 0.5,
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#667eea',
  },
  loadingText: {
    margin: 0,
  },
  spinner: {
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 20px',
  },
  error: {
    background: '#fee',
    color: '#c33',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '20px',
    borderLeft: '4px solid #c33',
  },
  smallText: {
    fontSize: '0.85em',
    color: '#888',
    marginTop: '5px',
  },
};