// Pure URL transformation — no server SDK, safe for client components
export function getCloudinaryOptimizedUrl(
  publicIdOrUrl: string,
  options?: { width?: number; height?: number; crop?: string }
): string {
  if (!publicIdOrUrl) return '';
  if (
    publicIdOrUrl.includes('res.cloudinary.com') &&
    publicIdOrUrl.includes('/upload/')
  ) {
    const params = ['f_auto', 'q_auto'];
    if (options?.width) params.push(`w_${options.width}`);
    if (options?.height) params.push(`h_${options.height}`);
    if (options?.crop) params.push(`c_${options.crop}`);
    return publicIdOrUrl.replace('/upload/', `/upload/${params.join(',')}/`);
  }
  return publicIdOrUrl;
}
