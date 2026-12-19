import { SiteSettings } from '../models/SiteSettings.js';
import { settingsSchema } from '../utils/validators.js';

export const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne({ singletonKey: 'main' });
  if (!settings) {
    settings = await SiteSettings.create({ singletonKey: 'main' });
  }
  return settings;
};

export const getSettings = async (_req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.json({ success: true, settings });
  } catch (err) {
    next(err);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const parsed = settingsSchema.parse(req.body);
    const settings = await getOrCreateSettings();
    Object.assign(settings, parsed);
    await settings.save();

    res.json({
      success: true,
      message: 'Site settings updated successfully.',
      settings,
    });
  } catch (err) {
    next(err);
  }
};
