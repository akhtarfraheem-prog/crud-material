import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  TableSortLabel,
  Box,
  Typography
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const UserTable = ({ users, onEdit, onDelete, sortBy, sortOrder, onSort }) => {
  const handleSort = (column) => {
    const isAsc = sortBy === column && sortOrder === 'ASC';
    onSort(column, isAsc ? 'DESC' : 'ASC');
  };

  if (users.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No users found
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.main' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              <TableSortLabel
                active={sortBy === 'id'}
                direction={sortBy === 'id' ? sortOrder.toLowerCase() : 'asc'}
                onClick={() => handleSort('id')}
                sx={{
                  '&.MuiTableSortLabel-root': { color: 'white' },
                  '&.MuiTableSortLabel-root:hover': { color: 'white' },
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                ID
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              <TableSortLabel
                active={sortBy === 'name'}
                direction={sortBy === 'name' ? sortOrder.toLowerCase() : 'asc'}
                onClick={() => handleSort('name')}
                sx={{
                  '&.MuiTableSortLabel-root': { color: 'white' },
                  '&.MuiTableSortLabel-root:hover': { color: 'white' },
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Name
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              <TableSortLabel
                active={sortBy === 'email'}
                direction={sortBy === 'email' ? sortOrder.toLowerCase() : 'asc'}
                onClick={() => handleSort('email')}
                sx={{
                  '&.MuiTableSortLabel-root': { color: 'white' },
                  '&.MuiTableSortLabel-root:hover': { color: 'white' },
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Email
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              <TableSortLabel
                active={sortBy === 'phone'}
                direction={sortBy === 'phone' ? sortOrder.toLowerCase() : 'asc'}
                onClick={() => handleSort('phone')}
                sx={{
                  '&.MuiTableSortLabel-root': { color: 'white' },
                  '&.MuiTableSortLabel-root:hover': { color: 'white' },
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Phone
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
              <TableSortLabel
                active={sortBy === 'position'}
                direction={sortBy === 'position' ? sortOrder.toLowerCase() : 'asc'}
                onClick={() => handleSort('position')}
                sx={{
                  '&.MuiTableSortLabel-root': { color: 'white' },
                  '&.MuiTableSortLabel-root:hover': { color: 'white' },
                  '&.Mui-active': { color: 'white' },
                  '& .MuiTableSortLabel-icon': { color: 'white !important' }
                }}
              >
                Position
              </TableSortLabel>
            </TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow 
              key={user.id}
              sx={{ 
                '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                '&:hover': { backgroundColor: 'action.selected' }
              }}
            >
              <TableCell>{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.phone || '-'}</TableCell>
              <TableCell>{user.position || '-'}</TableCell>
              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() => onEdit(user)}
                    size="small"
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() => onDelete(user)}
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;
