import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { cloudinary } from '../config/cloudinary.js';
import { env, isCloudinaryConfigured } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const MIME_TO_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

/**
 * Uploads an image buffer to Cloudinary when configured,
 * or saves to server/uploads/ for local development.
 */
export const uploadImageFile = async (file, subfolder = 'properties') => {
  if (!file || !file.buffer) {
    throw new Error('Invalid image file payload.');
  }

  if (isCloudinaryConfigured()) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `${env.cloudinary.folder}/${subfolder}`,
          resource_type: 'image',
          transformation: [{ width: 1600, height: 1200, crop: 'limit', quality: 'auto:good', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            provider: 'cloudinary',
          });
        }
      );
      uploadStream.end(file.buffer);
    });
  }

  // Local development fallback (persists on local disk under server/uploads)
  const ext = MIME_TO_EXT[file.mimetype] || '.jpg';
  const filename = `${subfolder}-${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const fullPath = path.join(UPLOADS_DIR, filename);
  await fs.promises.writeFile(fullPath, file.buffer);

  return {
    url: `${env.serverPublicUrl}/uploads/${filename}`,
    publicId: `local:${filename}`,
    provider: 'local',
  };
};

export const deleteImageFile = async (imageObj) => {
  if (!imageObj || !imageObj.publicId) return;

  try {
    if (imageObj.publicId.startsWith('local:')) {
      const filename = imageObj.publicId.replace('local:', '');
      // Guard against path traversal
      const safeName = path.basename(filename);
      const targetPath = path.join(UPLOADS_DIR, safeName);
      if (fs.existsSync(targetPath)) {
        await fs.promises.unlink(targetPath);
      }
      return;
    }

    if (imageObj.provider === 'cloudinary' && isCloudinaryConfigured()) {
      await cloudinary.uploader.destroy(imageObj.publicId);
    }
  } catch (err) {
    console.warn('Warning: failed to remove image asset:', imageObj.publicId, err.message);
  }
};
