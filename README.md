# React Native Ecommerce Flow

A reusable React Native ecommerce architecture showcase for product listing, cart management, checkout flow, API integration, and scalable mobile app development.

This repository is intended as a public technical showcase for clients. It demonstrates architecture, code organization, reusable UI components, ecommerce flow logic, and scalable React Native development practices using mock data and placeholder configuration only.

## Features

- Product listing
- Product details
- Cart management
- Checkout flow
- Order success screen
- Mock order history
- API-ready service layer
- Redux state management
- Reusable components
- Scalable folder structure
- Theme system
- Async storage placeholder
- Firebase-ready configuration

## Tech Stack

- React Native
- JavaScript
- Redux Toolkit
- React Navigation
- Axios
- Async Storage
- Firebase-ready structure

## Folder Structure

```text
src/
  assets/
    images/
      empty-cart.png
      order-success.png
      product-placeholder.png
    icons/
      cart.png
      profile.png
      search.png
    placeholders/
      .gitkeep
  components/
    Button/
    ProductCard/
    CartItem/
    EmptyState/
    Header/
    Input/
    Loader/
    PriceText/
    QuantitySelector/
    SearchBar/
  constants/
  data/
    products.js
    categories.js
    orders.js
  hooks/
    useCart.js
    useProducts.js
  navigation/
    AppNavigator.js
    CartNavigator.js
  screens/
    HomeScreen/
    ProductListScreen/
    ProductDetailsScreen/
    CartScreen/
    CheckoutScreen/
    OrderSuccessScreen/
    OrdersScreen/
    ProfileScreen/
  services/
    api/
      apiClient.js
      productService.js
      orderService.js
    firebase/
      firebaseConfig.example.js
    storage/
      storageService.js
  store/
    cartSlice.js
    productSlice.js
    store.js
  theme/
    colors.js
    spacing.js
    typography.js
  utils/
    currencyFormatter.js
    validators.js
    errorHandler.js
```

## Setup Instructions

```bash
npm install
npm run ios
npm run android
```

## Environment Setup

`.env.example` contains placeholder values only. For a real project, copy it to `.env` and replace the values with project-specific credentials.

```bash
cp .env.example .env
```

Do not commit real API keys, private credentials, production configuration, or client-owned business logic.

## What This Project Demonstrates

- Clean React Native architecture
- Ecommerce flow implementation
- Reusable component design
- API layer separation
- Scalable state management
- Production-style folder organization

## Screenshots

### Home Screen

Placeholder for app screenshot.

### Product Listing

Placeholder for app screenshot.

### Product Details

Placeholder for app screenshot.

### Cart

Placeholder for app screenshot.

### Checkout

Placeholder for app screenshot.

## GitHub Purpose

This repository is designed for portfolio review by startup founders, product teams, and Upwork clients. It uses mock data, dummy assets, and placeholder service configuration to demonstrate professional mobile app structure without exposing private client material.

## Branching

Use the `main` branch only. This is a showcase repository, not an actively maintained open-source product.

## Commit Message Guidance

First commit message:

```text
Initial scalable React Native ecommerce flow architecture setup
```

Future commit message examples:

- Add reusable ecommerce components
- Setup product listing and details flow
- Implement cart management structure
- Add checkout and order success screens
- Configure API service layer
- Update README documentation

Avoid vague commit messages such as `first commit`, `final`, `test`, `fix`, or `update`.

## Author

Imam Yousuf  
React Native Mobile App Developer  
Building scalable iOS and Android apps for startups and businesses.
