const Message = require('../models/Message');

// @desc    Get chat history between two users for a product
// @route   GET /api/messages/:productId/:userId
exports.getMessages = async (req, res) => {
  try {
    const { productId, userId } = req.params;
    const currentUser = req.user.id;

    const messages = await Message.find({
      product: productId,
      $or: [
        { sender: currentUser, receiver: userId },
        { sender: userId, receiver: currentUser }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send a message
// @route   POST /api/messages
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, productId, content } = req.body;
    
    const message = new Message({
      sender: req.user.id,
      receiver: receiverId,
      product: productId,
      content
    });

    const savedMessage = await message.save();
    res.status(201).json(savedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
