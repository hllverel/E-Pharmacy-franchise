import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    token: { type: String, default: null },
  },
  { timestamps: true, versionKey: false },
);

export const User = model("users", userSchema);
