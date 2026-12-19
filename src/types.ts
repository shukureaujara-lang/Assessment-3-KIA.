/**
 * LandLink core data types.
 * These interfaces describe the records used by the first version.
 */

export type UserRole = "buyer" | "seller" | "admin";
export type ListingStatus = "draft" | "published" | "under_review" | "sold" | "removed";
export type LandType = "residential" | "commercial" | "agricultural" | "industrial" | "mixed_use";
export type EnquiryStatus = "new" | "responded" | "closed";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
}

export interface LandLocation {
  state: string;
  lga: string;
  town: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

export interface LandListing {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  location: LandLocation;
  priceNaira: number;
  size: number;
  sizeUnit: "sqm" | "plots" | "hectares" | "acres";
  landType: LandType;
  status: ListingStatus;
  imageUrls: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  listingId: string;
  buyerId: string;
  message: string;
  contactPhone: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface SavedListing {
  id: string;
  userId: string;
  listingId: string;
  createdAt: string;
}
