// api/models/Item.js
import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    area: { type: String, default: '' },
    description: { type: String, default: '' },
    guide: {
      requirements: { type: [String], default: [] },
      steps: { type: [String], default: [] },
      tips: { type: [String], default: [] },
      external: { type: [String], default: [] },
    },
    dlc: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Item || mongoose.model('Item', ItemSchema);
