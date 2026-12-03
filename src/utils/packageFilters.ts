import { PackageItem } from '../types/travel';

export function isTaxiPackage(pkg: PackageItem): boolean {
  const slug = pkg.slug.toLowerCase();
  const title = pkg.title.toLowerCase();
  return (
    slug.includes('taxi') ||
    title.includes('taxi') ||
    pkg.categoryChips.some((c) => /taxi|cab/i.test(c))
  );
}

export function isSightseeingPackage(pkg: PackageItem): boolean {
  if (isTaxiPackage(pkg) || pkg.type === 'complete_package') return false;
  const slug = pkg.slug.toLowerCase();
  const title = pkg.title.toLowerCase();
  return (
    slug.includes('coach') ||
    slug.includes('dudhsagar') ||
    slug.includes('sightseeing') ||
    title.includes('coach tour') ||
    title.includes('waterfall') ||
    pkg.categoryChips.some((c) => /sightseeing|heritage|waterfall|fort/i.test(c))
  );
}

export function isPureActivityPackage(pkg: PackageItem): boolean {
  return pkg.type === 'activity_package' && !isTaxiPackage(pkg) && !isSightseeingPackage(pkg);
}

export function isCompleteHolidayPackage(pkg: PackageItem): boolean {
  return pkg.type === 'complete_package';
}
