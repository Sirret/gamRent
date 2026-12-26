const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      required: [true, 'Listing is required'],
    },
    renter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Renter is required'],
    },
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Landlord is required'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [1000, 'Message must be at most 1000 characters'],
    },
    status: {
      type: String,
      enum: { values: ['new', 'replied', 'closed'], message: 'Status must be new, replied or closed' },
      default: 'new',
    },
  },
  { timestamps: true }
);

inquirySchema.index({ landlord: 1 });
inquirySchema.index({ renter: 1 });
inquirySchema.index({ listing: 1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
