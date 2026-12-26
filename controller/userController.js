
exports.getAllUsers = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'get all Users',
    },
  });
};

exports.getUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'get User',
    },
  });
};

exports.createUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'create User',
    },
  });
};

exports.updateUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'update User',
    },
  });
};

exports.deleteUser = (req, res) => {
  res.status(204).json({
    status: 'success',
    data: null,
  });
};
