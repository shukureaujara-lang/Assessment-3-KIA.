import type { LandListing, User, Enquiry } from "./types.js";

// Sample data to demonstrate how LandLink's TypeScript interfaces are used.
const seller: User = {
  id: "user-001",
  fullName: "Amina Yusuf",
  email: "amina@example.com",
  phone: "08000000000",
  role: "seller",
  createdAt: new Date().toISOString()
};

const listing: LandListing = {
  id: "listing-001",
  sellerId: seller.id,
  title: "Residential plot in Dutse",
  description: "A sample listing for development and testing.",
  location: {
    state: "Jigawa",
    lga: "Dutse",
    town: "Dutse"
  },
  priceNaira: 2500000,
  size: 1,
  sizeUnit: "plots",
  landType: "residential",
  status: "published",
  imageUrls: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

const enquiry: Enquiry = {
  id: "enquiry-001",
  listingId: listing.id,
  buyerId: "user-002",
  message: "I am interested in this plot. How can I arrange a visit?",
  contactPhone: "08011111111",
  status: "new",
  createdAt: new Date().toISOString()
};

console.log("LANDLINK — SAMPLE PROJECT");
console.log("-------------------------");
console.log(`Seller: ${seller.fullName} (${seller.role})`);
console.log(`Listing: ${listing.title}`);
console.log(`Location: ${listing.location.town}, ${listing.location.state}`);
console.log(`Price: ₦${listing.priceNaira.toLocaleString("en-NG")}`);
console.log(`Enquiry status: ${enquiry.status}`);
