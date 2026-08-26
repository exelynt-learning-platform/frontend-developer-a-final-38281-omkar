import React from 'react';
import {
  Box,
  InputAdornment,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

// ─── Props ────────────────────────────────────────────────────────────────────

interface EmployeeSearchProps {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
  onClear: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

const EmployeeSearch: React.FC<EmployeeSearchProps> = ({
  value,
  onChange,
  onSearch,
  onClear,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', width: '100%', maxWidth: { xs: '100%', sm: 480 } }}>
      <TextField
        id="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search by Employee ID…"
        size="small"
        fullWidth
        variant="outlined"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#6366f1', fontSize: '1.1rem' }} />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton
                id="btn-clear-search"
                size="small"
                onClick={onClear}
                sx={{ color: '#94a3b8' }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
          sx: {
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 2,
            '& fieldset': { borderColor: 'rgba(99,102,241,0.25)' },
            '&:hover fieldset': { borderColor: 'rgba(99,102,241,0.5)' },
            '&.Mui-focused fieldset': { borderColor: '#6366f1' },
            color: '#e2e8f0',
          },
        }}
        InputLabelProps={{ sx: { color: '#94a3b8' } }}
        sx={{ '& .MuiInputBase-input': { color: '#e2e8f0' } }}
      />
      <Tooltip title="Search">
        <IconButton
          id="btn-search"
          onClick={onSearch}
          sx={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            borderRadius: 2,
            '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' },
          }}
        >
          <SearchIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default React.memo(EmployeeSearch);
