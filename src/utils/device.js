const userAgent = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent);

// گوشی/تبلت (iPadOS جدید خودش را Macintosh معرفی می‌کند)
export const isMobileDevice = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent()) ||
  (userAgent().includes('Macintosh') && navigator.maxTouchPoints > 1);
