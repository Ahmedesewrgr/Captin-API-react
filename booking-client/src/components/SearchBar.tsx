// src/components/SearchBar.tsx
import React, { useState } from 'react';
import { Form, FormControl } from 'react-bootstrap';

interface Props {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <Form className="d-flex">
      <FormControl
        type="search"
        placeholder="ابحث هنا..."
        value={query}
        onChange={handleChange}
        className="me-2"
      />
    </Form>
  );
};

export default SearchBar;