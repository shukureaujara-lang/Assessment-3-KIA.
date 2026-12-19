# LandLink — Project Brief

## 1. The business
LandLink is an online land marketplace that helps land sellers and buyers discover and enquire about land listings. The project is intended for the Nigerian land market. A real local estate agent or land seller can be used as the example business during project validation.

## 2. The problem
Land transactions are often initiated through physical visits, personal contacts and informal advertisements. Buyers may find it difficult to compare available plots, understand a listing's location, or contact the right seller. Sellers may struggle to reach serious buyers and keep listing information organised. LandLink will provide one online place to publish land listings and submit enquiries, while making clear that online listings do not replace independent title and ownership verification.

## 3. The users
- **Seller/agent:** creates, edits and manages land listings; responds to buyer enquiries.
- **Buyer:** searches and views listings, checks basic details and submits an enquiry.
- **Administrator:** reviews reported listings, manages users and removes misleading or prohibited content.

## 4. The records
The first version will use these core records:

1. **User:** id, fullName, email, phone, role, createdAt.
2. **LandListing:** id, sellerId, title, description, location, priceNaira, size, landType, status, imageUrls, createdAt.
3. **Enquiry:** id, listingId, buyerId, message, contactPhone, status, createdAt.
4. **SavedListing:** id, userId, listingId, createdAt.

## 5. The first five actions (by Week 5)
1. `POST /api/users` — register a buyer or seller account.
2. `POST /api/listings` — allow an authenticated seller to create a land listing.
3. `GET /api/listings` — return published listings, with optional location and price filters.
4. `GET /api/listings/:id` — return the details of one listing.
5. `POST /api/listings/:id/enquiries` — allow a buyer to send an enquiry about a listing.

## 6. The rules
- A user must be authenticated before creating a listing or sending an enquiry.
- Only the seller who owns a listing or an authorised administrator may edit or remove it.
- A listing must have a valid positive price, a location and required descriptive details before publication.
- LandLink must not claim that a title, survey plan or ownership has been legally verified unless an authorised verification process has actually taken place.

## 7. Later
- Map-based land discovery using OpenStreetMap.
- Secure image uploads using Cloudinary.
- Document uploads and a formal verification workflow.
- In-app messaging, notifications and advanced search.
- Reviews, analytics and payment integration, subject to legal and security review.

## Project scope note
The first version is a listing and enquiry platform, not a land-title registry, legal verification service, escrow service or guarantee of ownership. Buyers should conduct independent due diligence before paying for land.
