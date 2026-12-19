import multer from 'multer';
import path from 'path';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const MAX_FILE_SIZE_BYTES = 6 * 1024 * 1024; // 6 MB per image
const MAX_FILES_COUNT = 12;

const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_MIME_TYPES.has(file.mimetype) || !ALLOWED_EXTENSIONS.has(ext)) {
    const err = new Error('Only JPG, JPEG, PNG, and WEBP image files are allowed.');
    err.statusCode = 400;
    return cb(err, false);
  }
  cb(null, true);
};

export const uploadImages = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: MAX_FILES_COUNT,
  },
  fileFilter,
}).array('images', MAX_FILES_COUNT);
