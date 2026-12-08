/**
 * Central image manifest.
 *
 * Every image on the site is imported here exactly once and exported by key.
 * Components reference the key, never a path, so renaming a file is a one-line
 * change in this file rather than a search across the codebase.
 *
 * To replace a placeholder: save your file over the one in src/assets/images/
 * using the same filename. Nothing here changes. See the README in that folder
 * for the required dimensions of each one.
 *
 * Alt text does NOT live here. It lives in src/i18n/en/images.ts so it can be
 * translated, which means swapping a file never touches its accessibility or
 * SEO text. Use the `<Picture>` component, which pairs the two by key.
 */
import type { ImageMetadata } from 'astro';

import logo from '../assets/images/brand/primetrack-logo.png';

import homeHero from '../assets/images/home/home-hero-fleet.jpg';
import homeVideoTelematics from '../assets/images/home/home-video-telematics.jpg';
import homeFuelMonitoring from '../assets/images/home/home-fuel-monitoring.jpg';
import homeMobileApps from '../assets/images/home/home-mobile-apps.jpg';

import productVideoTracker from '../assets/images/products/products-video-tracker.jpg';
import productSolarTracker from '../assets/images/products/products-solar-tracker.jpg';
import productFuelSensor from '../assets/images/products/products-fuel-sensor.jpg';
import productStarTracker from '../assets/images/products/products-star-tracker.jpg';
import productFleetTracker from '../assets/images/products/products-fleet-tracker.jpg';
import productEcts from '../assets/images/products/products-ects.png';

import serviceFleetAnalytics from '../assets/images/services/services-fleet-analytics.jpg';
import serviceDriverMonitoring from '../assets/images/services/services-driver-monitoring.jpg';
import serviceApiIntegration from '../assets/images/services/services-api-integration.jpg';

import companyOffice from '../assets/images/company/company-office-kigali.jpg';
import companyInstall from '../assets/images/company/company-installation.jpg';

import ogDefault from '../assets/images/og/og-primetrack-rwanda.jpg';

import clientCimerwa from '../assets/images/clients/client-cimerwa.png';
import clientLolcUngukaFinance from '../assets/images/clients/client-lolc-unguka-finance.png';
import clientUnhcr from '../assets/images/clients/client-unhcr.png';
import clientSavvy from '../assets/images/clients/client-savvy.png';
import clientOryxEnergies from '../assets/images/clients/client-oryx-energies.png';
import clientAeeRwanda from '../assets/images/clients/client-aee-rwanda.png';
import clientLuxdev from '../assets/images/clients/client-luxdev.png';
import clientPracticalAction from '../assets/images/clients/client-practical-action.png';
import clientWesternSeed from '../assets/images/clients/client-western-seed.png';
import clientDsp from '../assets/images/clients/client-dsp.png';
import clientPrimateSafaris from '../assets/images/clients/client-primate-safaris.png';
import clientAgriValueChain from '../assets/images/clients/client-agri-value-chain.png';
import clientAlphaChoice from '../assets/images/clients/client-alpha-choice.png';
import clientDrivelink from '../assets/images/clients/client-drivelink.png';
import clientMctGlobal from '../assets/images/clients/client-mct-global.png';
import clientIpfg from '../assets/images/clients/client-ipfg.png';
import clientSalamaMachine from '../assets/images/clients/client-salama-machine.png';

import industryConstruction from '../assets/images/industries/construction.webp';
import industryFoodAndBeverage from '../assets/images/industries/food-and-beverage.webp';
import industryEmergencyServices from '../assets/images/industries/emergency-services.webp';
import industryLogistics from '../assets/images/industries/logistics.webp';
import industryFuelDistribution from '../assets/images/industries/fuel-distribution.webp';
import industryTransportation from '../assets/images/industries/transportation.webp';
import industryPassengerTransit from '../assets/images/industries/passenger-transit.webp';

import specs from './image-specs.json';

export const images = {
  logo,
  homeHero,
  homeVideoTelematics,
  homeFuelMonitoring,
  homeMobileApps,
  productVideoTracker,
  productSolarTracker,
  productFuelSensor,
  productStarTracker,
  productFleetTracker,
  productEcts,
  serviceFleetAnalytics,
  serviceDriverMonitoring,
  serviceApiIntegration,
  companyOffice,
  companyInstall,
  ogDefault,
} satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof images;

/** Client logo files, by the `logo` key used in `clients` (data/company.ts). */
export const clientLogoFiles: Record<string, ImageMetadata> = {
  cimerwa: clientCimerwa,
  lolcUngukaFinance: clientLolcUngukaFinance,
  unhcr: clientUnhcr,
  savvy: clientSavvy,
  oryxEnergies: clientOryxEnergies,
  aeeRwanda: clientAeeRwanda,
  luxdev: clientLuxdev,
  practicalAction: clientPracticalAction,
  westernSeed: clientWesternSeed,
  dsp: clientDsp,
  primateSafaris: clientPrimateSafaris,
  agriValueChain: clientAgriValueChain,
  alphaChoice: clientAlphaChoice,
  drivelink: clientDrivelink,
  mctGlobal: clientMctGlobal,
  ipfg: clientIpfg,
  salamaMachine: clientSalamaMachine,
};

/**
 * Industry photos for the homepage industry index: pointing at an industry
 * brings its photo up over the map (IndustryIndex). Keyed by the industry's
 * `key` (data/industries.ts). An industry with no photo here shows none, and
 * if none has one the map behaves exactly as before. Square, at least 1200px,
 * in src/assets/images/industries/. Decorative: the row beside it names the
 * industry, so the photo's alt text is empty.
 */
export const industryPhotos: Partial<Record<string, ImageMetadata>> = {
  construction: industryConstruction,
  foodAndBeverage: industryFoodAndBeverage,
  emergencyServices: industryEmergencyServices,
  logistics: industryLogistics,
  fuelDistribution: industryFuelDistribution,
  transportation: industryTransportation,
  passengerTransit: industryPassengerTransit,
  /* pharmaceutical: awaiting its photo. */
};

/** Which keys are still awaiting a real file. Drives the on-page dev badge. */
export const placeholderKeys: ReadonlySet<string> = new Set(
  specs.images.filter((s) => s.status === 'placeholder').map((s) => s.key),
);

export function isPlaceholder(key: ImageKey): boolean {
  return placeholderKeys.has(key);
}
