import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

// Ensure data directory exists
function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(filename: string): any[] {
  ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}

function writeJSON(filename: string, data: any[]) {
  ensureDir();
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), "utf-8");
}

export interface User {
  id: string;
  email: string;
  password: string;
  credits: number;
  createdAt: string;
  totalGenerated: number;
}

export interface ImageRecord {
  id: string;
  userId: string;
  prompt: string;
  imageUrl: string;
  aspectRatio: string;
  model: string;
  createdAt: string;
}

export function getUsers(): User[] {
  return readJSON("users.json");
}

export function saveUsers(users: User[]) {
  writeJSON("users.json", users);
}

export function findUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email === email);
}

export function findUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id);
}

export function createUser(user: User) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

export function updateUser(id: string, updates: Partial<User>) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...updates };
    saveUsers(users);
  }
}

export function getImages(): ImageRecord[] {
  return readJSON("images.json");
}

export function getUserImages(userId: string): ImageRecord[] {
  return getImages().filter((img) => img.userId === userId).reverse();
}

export function addImage(record: ImageRecord) {
  const images = getImages();
  images.push(record);
  writeJSON("images.json", images);
}

export function getAllPublicImages(): ImageRecord[] {
  return getImages().reverse();
}
