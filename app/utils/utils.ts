import { type ClassNameValue, twMerge } from 'tailwind-merge';
import {
  PI_DONATION_INTERVAL,
  PL_DONATION_INTERVAL,
  SA_DONATION_INTERVAL,
} from '../config/constants';
import type { Donation, User } from '../types/entities';

/**
 * Tailwind classnames merger
 * @param classNames Classnames
 * @return Merged classnames
 */
export const clx = (...classNames: ClassNameValue[]) => twMerge(...classNames);

/**
 * Convert version string to number
 * @param version Version string
 * @return Version number
 */
export const versionToNumber = (version: string) => {
  const [major = 0, minor = 0, patch = 0] = version.split('.').map(part => {
    const value = parseInt(part);
    return Number.isNaN(value) ? 0 : value;
  });
  return major * 1_000_000 + minor * 1_000 + patch;
};

/**
 * Get next donation date
 * @param lastDonation Last donation
 */
export const getNextDonationDate = (donations: Donation[], gender: User['gender']) => {
  const lastDonation = {
    date: new Date(donations[0].date),
    type: donations[0].type,
  };

  const nextSADonationDate = new Date(lastDonation.date);
  const nextPLDonationDate = new Date(lastDonation.date);
  const nextPIDonationDate = new Date(lastDonation.date);

  if (lastDonation.type === 'SA') {
    nextSADonationDate.setDate(lastDonation.date.getDate() + SA_DONATION_INTERVAL[gender]);
    nextPLDonationDate.setDate(lastDonation.date.getDate() + PL_DONATION_INTERVAL[gender]);
    nextPIDonationDate.setDate(lastDonation.date.getDate() + PI_DONATION_INTERVAL[gender]);

    return {
      nextSADonationDate,
      nextPLDonationDate,
      nextPIDonationDate,
    };
  } else {
    const lastSADonation = donations.find(donation => donation.type === 'SA');

    nextSADonationDate.setDate(lastDonation.date.getDate() + PL_DONATION_INTERVAL[gender]);
    if (lastSADonation) {
      // next whole blood = earlier of PL interval after last donation and SA interval after
      // last whole blood; day-of-month comparison is wrong across months, compare times
      const nextSAFromLastSADonation = new Date(lastSADonation.date);
      nextSAFromLastSADonation.setDate(
        nextSAFromLastSADonation.getDate() + SA_DONATION_INTERVAL[gender],
      );
      nextSADonationDate.setTime(
        Math.min(nextSADonationDate.getTime(), nextSAFromLastSADonation.getTime()),
      );
    }
    nextPLDonationDate.setDate(lastDonation.date.getDate() + SA_DONATION_INTERVAL[gender]);
    nextPIDonationDate.setDate(lastDonation.date.getDate() + SA_DONATION_INTERVAL[gender]);

    return {
      nextSADonationDate,
      nextPLDonationDate,
      nextPIDonationDate,
    };
  }
};
