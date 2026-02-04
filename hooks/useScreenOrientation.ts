import * as ScreenOrientation from 'expo-screen-orientation';
import { useEffect, useState } from 'react';

export function useScreenOrientation() {
  // وضعیت اولیه رو از سیستم‌عامل می‌گیریم
  const [orientation, setOrientation] = useState<ScreenOrientation.Orientation>(
    ScreenOrientation.Orientation.UNKNOWN
  );

  useEffect(() => {
    // یک تابع برای گرفتن و ست کردن جهت صفحه
    const getOrientation = async () => {
      const currentOrientation = await ScreenOrientation.getOrientationAsync();
      setOrientation(currentOrientation);
    };

    getOrientation();

    // اینجا یک "Listener" اضافه می‌کنیم که هر وقت کاربر گوشی رو چرخوند، خبردار بشیم
    const subscription = ScreenOrientation.addOrientationChangeListener((evt) => {
      setOrientation(evt.orientationInfo.orientation);
    });

    // خیلی مهم: وقتی کامپوننت از بین رفت، این Listener رو پاک می‌کنیم تا حافظه اشغال نشه
    return () => {
      ScreenOrientation.removeOrientationChangeListener(subscription);
    };
  }, []);

  return orientation;
}