const Message = require('../models/Message');

const sendMessage = async (req, res) => {
  try {
    const messageData = {
      ...req.body,
      sender_id: req.user.id
    };

    const message = await Message.create(messageData);
    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: message
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message'
    });
  }
};

const getInboxMessages = async (req, res) => {
  try {
    const messages = await Message.findInboxMessages(req.user.id);
    res.json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Get inbox messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch inbox messages'
    });
  }
};

const getSentMessages = async (req, res) => {
  try {
    const messages = await Message.findSentMessages(req.user.id);
    res.json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Get sent messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sent messages'
    });
  }
};

const markMessageRead = async (req, res) => {
  try {
    const message = await Message.markAsRead(req.params.id, req.user.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message marked as read'
    });
  } catch (error) {
    console.error('Mark message read error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark message as read'
    });
  }
};

module.exports = {
  sendMessage,
  getInboxMessages,
  getSentMessages,
  markMessageRead
}; 
