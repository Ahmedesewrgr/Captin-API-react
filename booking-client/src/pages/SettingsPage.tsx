import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';

const SettingsPage: React.FC = () => {
  const [language, setLanguage] = useState('ar');
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">⚙️ الإعدادات</h3>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>اللغة</Form.Label>
            <Form.Select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Check
              type="switch"
              label="الوضع الليلي"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </Form.Group>

          <Button variant="primary">💾 حفظ الإعدادات</Button>
        </Form>
      </div>
    </Container>
  );
};

export default SettingsPage;