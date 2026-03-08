const db = require('../config/database');

// Get all users with sorting and searching
exports.getAllUsers = async (req, res) => {
  try {
    const { search = '', sortBy = 'id', sortOrder = 'ASC' } = req.query;
    
    // Validate sortBy to prevent SQL injection
    const allowedColumns = ['id', 'name', 'email', 'phone', 'position', 'created_at'];
    const validSortBy = allowedColumns.includes(sortBy) ? sortBy : 'id';
    const validSortOrder = ['ASC', 'DESC'].includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'ASC';
    
    let query = 'SELECT * FROM users';
    let params = [];
    
    // Add search condition
    if (search) {
      query += ' WHERE name LIKE ? OR email LIKE ? OR phone LIKE ? OR position LIKE ?';
      const searchPattern = `%${search}%`;
      params = [searchPattern, searchPattern, searchPattern, searchPattern];
    }
    
    // Add sorting
    query += ` ORDER BY ${validSortBy} ${validSortOrder}`;
    
    const [users] = await db.query(query, params);
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

// Get single user by ID
exports.getUserById = async (req, res) => {
  try {
    const [users] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    
    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: users[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message
    });
  }
};

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { name, email, phone, position } = req.body;
    
    // Validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }
    
    const [result] = await db.query(
      'INSERT INTO users (name, email, phone, position) VALUES (?, ?, ?, ?)',
      [name, email, phone, position]
    );
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: result.insertId,
        name,
        email,
        phone,
        position
      }
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error creating user',
      error: error.message
    });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, phone, position } = req.body;
    const { id } = req.params;
    
    // Check if user exists
    const [existingUsers] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    
    if (existingUsers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    await db.query(
      'UPDATE users SET name = ?, email = ?, phone = ?, position = ? WHERE id = ?',
      [name, email, phone, position, id]
    );
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: {
        id,
        name,
        email,
        phone,
        position
      }
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error updating user',
      error: error.message
    });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting user',
      error: error.message
    });
  }
};
