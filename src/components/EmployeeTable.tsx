import React from 'react';
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  Skeleton,
  Alert,
  Card,
  CardContent,
  CardActions,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import EmailIcon from '@mui/icons-material/Email';
import WorkIcon from '@mui/icons-material/Work';
import PublicIcon from '@mui/icons-material/Public';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import type { Employee } from '../types';

// ─── Props ────────────────────────────────────────────────────────────────────

interface EmployeeTableProps {
  employees: Employee[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function initials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#3b82f6', '#ef4444', '#14b8a6',
];

function avatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

const COLUMNS = ['Employee', 'Email', 'Department', 'Position', 'Salary', 'Country', 'Hire Date', 'Status', 'Actions'];

// ─── Mobile Card View ────────────────────────────────────────────────────────

const MobileCard: React.FC<{
  emp: Employee;
  idx: number;
  onEdit: (e: Employee) => void;
  onDelete: (e: Employee) => void;
}> = ({ emp, idx, onEdit, onDelete }) => (
  <Card
    id={`row-${emp.id}`}
    sx={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(99,102,241,0.12)',
      borderRadius: 3,
      mb: 1.5,
      animation: `fadeInUp 0.3s ease ${idx * 0.05}s both`,
      '@keyframes fadeInUp': {
        from: { opacity: 0, transform: 'translateY(10px)' },
        to:   { opacity: 1, transform: 'translateY(0)' },
      },
      transition: 'border-color 0.2s',
      '&:hover': { borderColor: 'rgba(99,102,241,0.35)' },
    }}
  >
    <CardContent sx={{ pb: '8px !important', px: 2, pt: 2 }}>
      {/* Header row: avatar + name + status */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
        <Avatar
          sx={{
            width: 42,
            height: 42,
            fontSize: '0.9rem',
            fontWeight: 700,
            background: avatarColor(emp.name),
            flexShrink: 0,
          }}
        >
          {initials(emp.name)}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="body1"
            sx={{ fontWeight: 700, color: '#e2e8f0', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          >
            {emp.name}
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            ID #{emp.id}
          </Typography>
        </Box>
        <Chip
          label={emp.status}
          size="small"
          sx={{
            background: emp.status === 'active' ? 'rgba(52,211,153,0.15)' : 'rgba(148,163,184,0.1)',
            color: emp.status === 'active' ? '#34d399' : '#94a3b8',
            fontWeight: 700,
            textTransform: 'capitalize',
            fontSize: '0.65rem',
            height: 22,
            flexShrink: 0,
          }}
        />
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 1.5 }} />

      {/* Detail rows */}
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
        <DetailRow icon={<EmailIcon sx={{ fontSize: '0.8rem' }} />} label="Email" value={emp.email} fullWidth />
        <DetailRow icon={<WorkIcon sx={{ fontSize: '0.8rem' }} />} label="Dept" value={emp.department} />
        <DetailRow icon={<WorkIcon sx={{ fontSize: '0.8rem' }} />} label="Position" value={emp.position} />
        <DetailRow icon={<AttachMoneyIcon sx={{ fontSize: '0.8rem' }} />} label="Salary" value={`$${Number(emp.salary).toLocaleString()}`} valueColor="#34d399" />
        <DetailRow icon={<PublicIcon sx={{ fontSize: '0.8rem' }} />} label="Country" value={emp.country} />
        <DetailRow icon={null} label="Hired" value={emp.hireDate ? new Date(emp.hireDate).toLocaleDateString() : '—'} />
      </Box>
    </CardContent>

    <CardActions sx={{ px: 2, pt: 0, pb: 1.5, justifyContent: 'flex-end', gap: 0.5 }}>
      <Tooltip title="Edit">
        <IconButton
          id={`btn-edit-${emp.id}`}
          size="small"
          onClick={() => onEdit(emp)}
          sx={{ color: '#6366f1', '&:hover': { background: 'rgba(99,102,241,0.15)' } }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Delete">
        <IconButton
          id={`btn-delete-${emp.id}`}
          size="small"
          onClick={() => onDelete(emp)}
          sx={{ color: '#f87171', '&:hover': { background: 'rgba(248,113,113,0.15)' } }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </CardActions>
  </Card>
);

// tiny helper component
const DetailRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  fullWidth?: boolean;
  valueColor?: string;
}> = ({ icon, label, value, fullWidth, valueColor }) => (
  <Box sx={{ gridColumn: fullWidth ? '1 / -1' : undefined }}>
    <Typography variant="caption" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 0.4, mb: 0.2 }}>
      {icon}{label}
    </Typography>
    <Typography
      variant="body2"
      sx={{
        color: valueColor ?? '#cbd5e1',
        fontWeight: valueColor ? 700 : 400,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontSize: '0.78rem',
      }}
    >
      {value}
    </Typography>
  </Box>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  status,
  error,
  onEdit,
  onDelete,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // < 600px

  // Loading skeleton
  if (status === 'loading') {
    return isMobile ? (
      <Box>
        {Array.from({ length: 3 }).map((_, i) => (
          <Card
            key={i}
            sx={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(99,102,241,0.1)', borderRadius: 3, mb: 1.5 }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
                <Skeleton variant="circular" width={42} height={42} sx={{ bgcolor: 'rgba(255,255,255,0.06)', flexShrink: 0 }} />
                <Box sx={{ flex: 1 }}>
                  <Skeleton variant="rounded" height={16} width="60%" sx={{ bgcolor: 'rgba(255,255,255,0.05)', mb: 0.75 }} />
                  <Skeleton variant="rounded" height={12} width="40%" sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
                </Box>
              </Box>
              <Skeleton variant="rounded" height={60} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
            </CardContent>
          </Card>
        ))}
      </Box>
    ) : (
      <TableContainer component={Paper} sx={tablePaperSx}>
        <Table>
          <TableHead>
            <TableRow>
              {COLUMNS.map((col) => (
                <TableCell key={col} sx={headerCellSx}>{col}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                {COLUMNS.map((col) => (
                  <TableCell key={col}>
                    <Skeleton variant="rounded" height={20} animation="wave" sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <Alert
        severity="error"
        sx={{ borderRadius: 2, background: 'rgba(239,68,68,0.1)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.3)' }}
      >
        {error ?? 'An unexpected error occurred. Please try again.'}
      </Alert>
    );
  }

  // Empty state
  if (employees.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 6, md: 10 },
          gap: 2,
          color: '#64748b',
          textAlign: 'center',
        }}
      >
        <PersonOffIcon sx={{ fontSize: { xs: 44, md: 56 }, color: '#334155' }} />
        <Typography variant="h6" sx={{ color: '#475569', fontWeight: 600, fontSize: { xs: '1rem', md: '1.25rem' } }}>
          No employees found
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748b', px: 2 }}>
          Add your first employee using the button above.
        </Typography>
      </Box>
    );
  }

  // ─── Mobile: card list ────────────────────────────────────────────────────

  if (isMobile) {
    return (
      <Box>
        {employees.map((emp, idx) => (
          <MobileCard key={emp.id} emp={emp} idx={idx} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </Box>
    );
  }

  // ─── Tablet + Desktop: scrollable table ──────────────────────────────────

  return (
    <Box sx={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
      <TableContainer
        component={Paper}
        sx={{ ...tablePaperSx, minWidth: 820 }}
      >
        <Table>
          <TableHead>
            <TableRow>
              {COLUMNS.map((col) => (
                <TableCell key={col} sx={headerCellSx}>
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp, idx) => (
              <TableRow
                key={emp.id}
                id={`row-${emp.id}`}
                sx={{
                  '&:hover': { background: 'rgba(99,102,241,0.06)' },
                  transition: 'background 0.15s',
                  animation: `fadeIn 0.3s ease ${idx * 0.04}s both`,
                  '@keyframes fadeIn': {
                    from: { opacity: 0, transform: 'translateY(6px)' },
                    to:   { opacity: 1, transform: 'translateY(0)' },
                  },
                }}
              >
                {/* Name + Avatar */}
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        background: avatarColor(emp.name),
                        flexShrink: 0,
                      }}
                    >
                      {initials(emp.name)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#e2e8f0', lineHeight: 1.2 }}>
                        {emp.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b' }}>
                        #{emp.id}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                {/* Email */}
                <TableCell sx={{ ...cellSx, maxWidth: 180 }}>
                  <Typography
                    variant="body2"
                    sx={{ color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  >
                    {emp.email}
                  </Typography>
                </TableCell>

                {/* Department */}
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>
                  <Chip
                    label={emp.department}
                    size="small"
                    sx={{
                      background: 'rgba(99,102,241,0.15)',
                      color: '#a5b4fc',
                      fontWeight: 600,
                      fontSize: '0.68rem',
                    }}
                  />
                </TableCell>

                {/* Position */}
                <TableCell sx={{ ...cellSx, color: '#cbd5e1', whiteSpace: 'nowrap' }}>{emp.position}</TableCell>

                {/* Salary */}
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>
                  <Typography variant="body2" sx={{ color: '#34d399', fontWeight: 600 }}>
                    ${Number(emp.salary).toLocaleString()}
                  </Typography>
                </TableCell>

                {/* Country */}
                <TableCell sx={{ ...cellSx, color: '#94a3b8', whiteSpace: 'nowrap' }}>{emp.country}</TableCell>

                {/* Hire Date */}
                <TableCell sx={{ ...cellSx, color: '#94a3b8', whiteSpace: 'nowrap' }}>
                  {emp.hireDate ? new Date(emp.hireDate).toLocaleDateString() : '—'}
                </TableCell>

                {/* Status */}
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>
                  <Chip
                    label={emp.status}
                    size="small"
                    sx={{
                      background: emp.status === 'active' ? 'rgba(52,211,153,0.15)' : 'rgba(148,163,184,0.1)',
                      color: emp.status === 'active' ? '#34d399' : '#94a3b8',
                      fontWeight: 700,
                      textTransform: 'capitalize',
                      fontSize: '0.68rem',
                    }}
                  />
                </TableCell>

                {/* Actions */}
                <TableCell sx={{ ...cellSx, whiteSpace: 'nowrap' }}>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="Edit">
                      <IconButton
                        id={`btn-edit-${emp.id}`}
                        size="small"
                        onClick={() => onEdit(emp)}
                        sx={{ color: '#6366f1', '&:hover': { background: 'rgba(99,102,241,0.15)' } }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        id={`btn-delete-${emp.id}`}
                        size="small"
                        onClick={() => onDelete(emp)}
                        sx={{ color: '#f87171', '&:hover': { background: 'rgba(248,113,113,0.15)' } }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

// ─── Shared SX ───────────────────────────────────────────────────────────────

const tablePaperSx = {
  background: 'transparent',
  boxShadow: 'none',
  border: '1px solid rgba(99,102,241,0.12)',
  borderRadius: 3,
  overflow: 'hidden',
};

const headerCellSx = {
  background: 'rgba(99,102,241,0.08)',
  color: '#7c3aed',
  fontWeight: 700,
  fontSize: '0.7rem',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
  borderBottom: '1px solid rgba(99,102,241,0.15)',
  py: 1.5,
  whiteSpace: 'nowrap' as const,
};

const cellSx = {
  borderBottom: '1px solid rgba(255,255,255,0.04)',
  py: 1.25,
  color: '#e2e8f0',
};

export default EmployeeTable;
