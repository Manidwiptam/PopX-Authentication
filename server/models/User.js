import mongoose from 'mongoose';
import { decryptField } from '../config/security.js';

const userSchema = new mongoose.Schema(
  {
    fullNameEncrypted: {
      type: String,
      required: true
    },
    phoneNumberEncrypted: {
      type: String,
      required: true
    },
    emailEncrypted: {
      type: String,
      required: true
    },
    emailHash: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    password: {
      type: String,
      required: true
    },
    companyNameEncrypted: {
      type: String,
      required: true
    },
    isAgency: {
      type: Boolean,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    versionKey: false
  }
);

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id.toString(),
    fullName: decryptField(this.fullNameEncrypted),
    phoneNumber: decryptField(this.phoneNumberEncrypted),
    email: decryptField(this.emailEncrypted),
    companyName: decryptField(this.companyNameEncrypted),
    isAgency: this.isAgency,
    createdAt: this.createdAt
  };
};

const User = mongoose.model('User', userSchema);

export default User;
