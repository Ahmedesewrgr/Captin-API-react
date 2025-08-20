import React from 'react';
import { ButtonGroup, ToggleButton } from 'react-bootstrap';

interface Props {
  selected: string;
  onChange: (status: string) => void;
}

const statuses = [
  { value: 'all', label: 'الكل' },
  { value: 'confirmed', label: 'مؤكد' },
  { value: 'pending', label: 'قيد الانتظار' },
  { value: 'cancelled', label: 'ملغي' },
];

const StatusFilter: React.FC<Props> = ({ selected, onChange }) => {
  return (
    <ButtonGroup className="mb-3">
      {statuses.map((s) => (
        <ToggleButton
          key={s.value}
          id={`status-${s.value}`}
          type="radio"
          variant="outline-primary"
          name="status"
          value={s.value}
          checked={selected === s.value}
          onChange={(e) => onChange(e.currentTarget.value)}
        >
          {s.label}
        </ToggleButton>
      ))}
    </ButtonGroup>
  );
};

export default StatusFilter;