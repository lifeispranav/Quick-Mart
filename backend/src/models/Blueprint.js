import mongoose from 'mongoose';

const blueprintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Blueprint title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    emoji: {
      type: String,
      default: '📦',
    },
    // Array of category strings that Zap will resolve to products
    categories: {
      type: [String],
      required: [true, 'At least one category is required'],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Blueprint must have at least one category',
      },
    },
    imageUrl: {
      type: String,
      default: '',
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Blueprint = mongoose.model('Blueprint', blueprintSchema);
export default Blueprint;
