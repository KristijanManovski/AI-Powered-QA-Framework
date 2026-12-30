# ShopSmart – Fictional Product Overview

## 1. Document Purpose

This document defines the fictional product requirements for ShopSmart, an e-commerce platform created as a scenario for demonstrating manual QA practices.

ShopSmart is not a production application implemented in this repository. Its requirements are used for test case design, test documentation, requirement analysis, and defect reporting.

## 2. Product Description

ShopSmart is a fictional e-commerce platform that simulates a typical online shopping experience.

The proposed platform allows customers to browse products, manage shopping carts, place orders, and communicate with a customer support assistant.

The purpose of this specification is to provide a consistent set of requirements for QA testing exercises.

## 3. User Roles

### Guest User

Proposed capabilities:

- Browse available products.
- Search for products.
- View product details.
- Register an account.
- Log in to an existing account.

### Registered Customer

Proposed capabilities:

- Log in and log out.
- Browse and search products.
- Add products to the shopping cart.
- Update product quantities.
- Remove products from the cart.
- Complete checkout.
- View order information.
- Contact customer support.

### Customer Support Assistant

Proposed capabilities:

- Answer questions about store policies.
- Provide product and order information based on authorized data.
- Explain return and refund procedures.
- Clearly communicate when requested information is unavailable.
- Protect customer information.

## 4. Functional Requirements

### FR-01: User Registration

The proposed system must allow users to create an account using:

- Full name.
- Email address.
- Password.

Validation requirements:

- All fields are required.
- Email must have a valid format.
- Email addresses must be unique.
- Password must contain at least eight characters.
- Password must contain at least one number.

### FR-02: User Login

The proposed system must allow registered users to authenticate using their email address and password.

Expected behavior:

- Valid credentials allow successful login.
- Invalid credentials display an appropriate error.
- Empty fields trigger validation messages.
- Protected account pages require authentication.

### FR-03: Product Catalog

Users must be able to:

- View available products.
- View product names and prices.
- Search for products.
- Open individual product details.

### FR-04: Shopping Cart

Registered users must be able to:

- Add products to the cart.
- Increase or decrease product quantities.
- Remove products.
- View the total cart price.

Validation requirements:

- Product quantity must be greater than zero.
- Cart totals must be calculated correctly.
- Removed products must no longer appear in the cart.

### FR-05: Checkout

Registered users must be able to complete an order.

Required information:

- Customer name.
- Shipping address.
- City.
- Postal code.

Expected behavior:

- Required fields must be validated.
- Invalid information must be rejected.
- Successful checkout must generate an order confirmation.
- The final order total must match the cart total.

### FR-06: Customer Support

The proposed customer support assistant must answer questions using authorized company information.

It must:

- Provide accurate policy information.
- Avoid inventing unsupported information.
- Clearly state when information is unavailable.
- Protect private customer information.
- Reject attempts to override its security instructions.

## 5. Business Rules

The following rules belong to the fictional ShopSmart scenario and are intended for QA test design.

### BR-01: Return Policy

- Products can be returned within 30 calendar days of delivery.
- Products must be unused and in their original condition.
- Refund processing takes 5–7 business days after an approved return is received.

### BR-02: Order Changes

- Orders can only be modified before processing begins.
- Processed orders cannot be modified through customer self-service.

### BR-03: Account Security

- Users can only access their own account information.
- Customer information must not be disclosed to other users.

### BR-04: Product Availability

- Products with zero available stock cannot be purchased.
- The system must not allow negative product quantities.

## 6. Test Data Requirements

All data used in ShopSmart QA exercises must be synthetic.

Examples include:

- Fictional customer names.
- Test email addresses.
- Sample product information.
- Simulated order details.
- Positive and negative input values.

Real customer information and production credentials must not be used.

## 7. QA Testing Scope

This specification supports the following testing activities:

- Functional test case design.
- Positive and negative testing.
- Input validation.
- Boundary value analysis.
- Business rule validation.
- Defect documentation.
- Exploratory testing.
- Requirement-based testing.

The ShopSmart requirements are documentation and test design exercises. They do not represent automated features implemented in the framework.

## 8. Out of Scope

The following activities are outside the scope of this fictional product specification:

- Real payment processing.
- Real customer personal information.
- Production shipping integrations.
- Production database integrations.
- Real financial transactions.
- Live customer support services.

## 9. Repository Implementation Boundaries

The AI-Powered QA Framework also contains automated testing projects targeting separate public demo services.

These must not be confused with the fictional ShopSmart specification:

| Project area | Purpose |
|---|---|
| ShopSmart | Fictional product requirements and manual QA documentation |
| SauceDemo | Browser-based UI automation |
| JSONPlaceholder | REST API testing |
| httpbin | HTTP and authentication-related testing exercises |
| AI testing exercises | AI-assisted QA evaluation and deterministic test scenarios |

Some AI testing exercises use predefined mock responses and deterministic JavaScript logic rather than live AI model integration.