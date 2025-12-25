# ERKA Construction Materials E-Commerce

This is a Next.js 14+ e-commerce landing page for ERKA, a construction materials company. It uses Tailwind CSS for styling and Lucide React for icons. It is fully containerized with Docker.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components (Navbar, ProductCard, Footer).
- `lib/`: Utility functions and mock data.
- `public/`: Static assets.

## Getting Started

### Using Docker (Recommended)

To run the application immediately with Docker:

1.  Make sure you have Docker and Docker Compose installed.
2.  Run the following command:

    ```bash
    docker-compose up --build
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

### Local Development

To run the application locally without Docker:

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Run the development server:

    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Responsive Design:** Works on mobile, tablet, and desktop.
- **Mock Data:** Comprehensive mock data for categories and products in `lib/data.ts`.
- **Modern UI:** Clean and professional interface inspired by industry standards.
- **Dockerized:** Production-ready Dockerfile and docker-compose.yml.
