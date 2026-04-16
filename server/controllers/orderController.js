const Razorpay = require('razorpay');
const crypto = require('crypto');
const Product = require('../models/Product');
const User = require('../models/User');
const twilio = require('twilio');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'mock_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'mock_key_secret',
});

// @desc    Create a Razorpay order
// @route   POST /api/orders/create
exports.createOrder = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await Product.findById(productId);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const options = {
      amount: product.price * 100, // amount in the smallest currency unit (paise)
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`
    };

    // Note: If you don't have valid Razorpay keys, this will fail in real test
    // To mock it, we can check if keys are mock keys and return a mock order
    if (process.env.RAZORPAY_KEY_ID === 'mock_razorpay_key_id') {
      return res.json({
        id: `mock_order_${Date.now()}`,
        amount: options.amount,
        currency: "INR",
        product
      });
    }

    const order = await razorpay.orders.create(options);
    res.json({...order, product});

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify Razorpay payment
// @route   POST /api/orders/verify
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, productId } = req.body;

    const sendSMS = async (pId) => {
      try {
        const product = await Product.findById(pId).populate('sellerId');
        const buyer = await User.findById(req.user.id);
        
        if (product && product.sellerId && product.sellerId.contact) {
          const messageStr = `Hello ${product.sellerId.name}, great news! Your product '${product.title}' on Ami Store has just been sold to ${buyer.name}!`;
          
          if (process.env.TWILIO_ACCOUNT_SID === 'mock_sid' || !process.env.TWILIO_ACCOUNT_SID) {
            console.log('\n--- MOCK SMS SENT ---');
            console.log(`To: ${product.sellerId.contact}`);
            console.log(`Message: ${messageStr}`);
            console.log('---------------------\n');
          } else {
            const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
            await client.messages.create({
              body: messageStr,
              from: process.env.TWILIO_PHONE_NUMBER,
              to: product.sellerId.contact
            });
            console.log('Real SMS notification sent successfully via Twilio.');
          }
        }
      } catch (smsError) {
        console.error('Failed to send SMS notification:', smsError);
      }
    };

    if (process.env.RAZORPAY_KEY_ID === 'mock_razorpay_key_id') {
      // Mock logic for success
      await Product.findByIdAndUpdate(productId, { status: 'Sold' });
      await sendSMS(productId);
      return res.json({ success: true, message: 'Mock payment verified successfully' });
    }

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      // Payment is successful, update product status to Sold
      await Product.findByIdAndUpdate(productId, { status: 'Sold' });
      await sendSMS(productId);
      return res.status(200).json({ message: "Payment verified successfully" });
    } else {
      return res.status(400).json({ message: "Invalid signature sent!" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
