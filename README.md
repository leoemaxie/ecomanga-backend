# ecomanga-backend

## Introduction
ecomanga-backend is a backend service built using NestJS, a progressive Node.js framework for building efficient and scalable server-side applications.

## Prerequisites
- Node.js (>= 12.x)
- npm (>= 6.x) or yarn (>= 1.x)
- NestJS CLI (optional but recommended)

## Installation
1. Clone the repository:
    ```bash
    git clone https://github.com/leoemaxie/ecomanga-backend.git
    cd ecomanga-backend
    ```

2. Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3. Copy the sample environment file to create your own configuration:
    ```bash
    cp .env.sample .env
    ```

## Running the Application
1. Start the development server:
    ```bash
    npm run start:dev
    # or
    yarn start:dev
    ```

2. The application will be running at `http://localhost:3000`.

## Building the Application
To build the application for production, run:
```bash
npm run build
# or
yarn build
```

## Testing
Run unit tests:
```bash
npm run test
# or
yarn test
```

Run end-to-end tests:
```bash
npm run test:e2e
# or
yarn test:e2e
```

## Project Structure
- `src/` - Source code of the application
- `test/` - Test files
- `dist/` - Compiled output (after build)

## Documentation
For more information about NestJS, visit the [official documentation](https://docs.nestjs.com).


## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.